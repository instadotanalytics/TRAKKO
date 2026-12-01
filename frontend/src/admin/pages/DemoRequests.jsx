import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Search,
  Eye,
  Trash2,
  Download,
  CalendarCheck,
  X,
  Mail,
  Phone,
  Calendar,
  User,
  Filter,
  RefreshCw,
  Loader2,
  AlertCircle,
  Building2,
  Users,
  Save,
} from "lucide-react";

import AdminStatsCard from "../components/AdminStatsCard";
import AdminTable from "../components/AdminTable";

import Badge from "../../components/common/Badge";
import ConfirmModal from "../../components/common/ConfirmModal";

import {
  getDemoRequests,
  updateDemoRequest,
  deleteDemoRequest,
} from "../../services/demoService";

const statusOptions = [
  { label: "New", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Scheduled", value: "scheduled" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const DemoRequests = () => {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [requestToDelete, setRequestToDelete] = useState(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 100,
    totalPages: 0,
  });

  // Fetch demo requests
  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getDemoRequests({
        page: 1,
        limit: 100,
        search,
        status: statusFilter,
      });

      setRequests(result.requests || []);

      setPagination(
        result.pagination || {
          total: 0,
          page: 1,
          limit: 100,
          totalPages: 0,
        }
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load demo requests."
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchRequests, 350);
    return () => clearTimeout(timer);
  }, [fetchRequests]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: pagination.total,
      new: requests.filter((item) => item.status === "new").length,
      contacted: requests.filter(
        (item) => item.status === "contacted"
      ).length,
      scheduled: requests.filter(
        (item) => item.status === "scheduled"
      ).length,
    };
  }, [requests, pagination.total]);

  const statusLabel = (status) => {
    const option = statusOptions.find(
      (item) => item.value === status
    );

    return option?.label || status;
  };

  const statusVariant = (status) => {
    if (status === "new") return "info";
    if (status === "contacted") return "warning";
    if (status === "scheduled") return "info";
    return "success";
  };

  // Update request status
  const handleUpdateStatus = async (id, status) => {
    try {
      setActionLoading(true);
      setError("");
      setNotice("");

      const response = await updateDemoRequest(id, { status });
      const updatedRequest = response.data?.request;

      if (updatedRequest) {
        setRequests((previous) =>
          previous.map((item) =>
            item._id === id ? updatedRequest : item
          )
        );

        setSelectedRequest(updatedRequest);
      } else {
        await fetchRequests();
      }

      setNotice("Demo request status updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update demo request."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Update admin notes
  const handleUpdateNotes = async (id, adminNotes) => {
    try {
      setActionLoading(true);
      setError("");
      setNotice("");

      const response = await updateDemoRequest(id, {
        adminNotes,
      });

      const updatedRequest = response.data?.request;

      if (updatedRequest) {
        setRequests((previous) =>
          previous.map((item) =>
            item._id === id ? updatedRequest : item
          )
        );

        setSelectedRequest(updatedRequest);
      }

      setNotice("Admin notes saved successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save admin notes."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Delete request
  const handleDelete = async () => {
    if (!requestToDelete) return;

    try {
      setActionLoading(true);
      setError("");

      await deleteDemoRequest(requestToDelete._id);

      setRequests((previous) =>
        previous.filter(
          (item) => item._id !== requestToDelete._id
        )
      );

      if (selectedRequest?._id === requestToDelete._id) {
        setSelectedRequest(null);
      }

      setPagination((previous) => ({
        ...previous,
        total: Math.max(0, previous.total - 1),
      }));

      setRequestToDelete(null);
      setNotice("Demo request deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete demo request."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Export CSV
  const exportRequests = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Company",
      "Employees",
      "Message",
      "Date",
      "Status",
      "Admin Notes",
    ];

    const rows = requests.map((item) => [
      item.name,
      item.email,
      item.phone,
      item.company,
      item.employees,
      item.message,
      formatDate(item.createdAt),
      statusLabel(item.status),
      item.adminNotes,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "trakko-demo-requests.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Table columns
  const columns = [
    {
      key: "name",
      label: "Contact",
      render: (row) => (
        <div>
          <p className="font-semibold text-[#111827]">
            {row.name}
          </p>

          <p className="mt-1 text-xs text-[#8A9AAF]">
            {row.email}
          </p>
        </div>
      ),
    },
    {
      key: "company",
      label: "Company",
      render: (row) => row.company || "—",
    },
    {
      key: "employees",
      label: "Employees",
      render: (row) => row.employees || "—",
    },
    {
      key: "createdAt",
      label: "Date",
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <Badge variant={statusVariant(row.status)}>
          {statusLabel(row.status)}
        </Badge>
      ),
    },
  ];

  if (loading && requests.length === 0) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={35}
            className="mx-auto animate-spin text-[#0CA6B7]"
          />

          <p className="mt-3 text-sm text-[#536B89]">
            Loading demo requests...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-[#111827]">
            Demo Requests
          </h2>

          <p className="mt-2 text-sm text-[#536B89]">
            Manage product demo requests received through your website.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchRequests}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={exportRequests}
            disabled={requests.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {/* Success */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {notice}

          <button onClick={() => setNotice("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatsCard
          title="Total Requests"
          value={stats.total}
          icon={CalendarCheck}
          description="All database records"
        />

        <AdminStatsCard
          title="New Requests"
          value={stats.new}
          icon={CalendarCheck}
          description="Awaiting response"
        />

        <AdminStatsCard
          title="Contacted"
          value={stats.contacted}
          icon={Mail}
          description="Follow-up initiated"
        />

        <AdminStatsCard
          title="Scheduled"
          value={stats.scheduled}
          icon={Calendar}
          description="Demo scheduled"
        />
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          <div className="relative md:col-span-2">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email, phone or company..."
              className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
            />
          </div>

          <div className="relative">
            <Filter
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
            />

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              className="w-full appearance-none rounded-xl border border-[#E5EAF0] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
            >
              <option value="">All Statuses</option>

              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-[#8A9AAF]">
            Showing {requests.length} of {pagination.total} requests
          </p>

          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("");
            }}
            className="text-xs font-semibold text-[#0CA6B7] hover:underline"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Table */}
      <section>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#111827]">
            All Demo Requests
          </h3>
        </div>

        <AdminTable
          columns={columns}
          data={requests}
          rowKey="_id"
          emptyMessage="No demo requests found."
          renderActions={(request) => (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSelectedRequest(request)}
                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                title="View Details"
              >
                <Eye size={17} />
              </button>

              <button
                onClick={() => setRequestToDelete(request)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                title="Delete Request"
              >
                <Trash2 size={17} />
              </button>
            </div>
          )}
        />
      </section>

      {/* Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#111827]">
                  Demo Request Details
                </h3>

                <p className="mt-1 text-xs text-[#8A9AAF]">
                  Review and manage this demo request.
                </p>
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F8F9] text-[#0CA6B7]">
                  <User size={21} />
                </div>

                <div>
                  <h4 className="font-bold text-[#111827]">
                    {selectedRequest.name}
                  </h4>

                  <p className="text-xs text-[#8A9AAF]">
                    {selectedRequest.company}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Mail size={18} className="text-[#0CA6B7]" />
                {selectedRequest.email}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Phone size={18} className="text-[#0CA6B7]" />
                {selectedRequest.phone || "Not provided"}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Building2 size={18} className="text-[#0CA6B7]" />
                {selectedRequest.company || "Not provided"}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Users size={18} className="text-[#0CA6B7]" />
                {selectedRequest.employees || "Not specified"}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Calendar size={18} className="text-[#0CA6B7]" />
                {formatDate(selectedRequest.createdAt)}
              </div>

              <div className="rounded-xl bg-[#F7FAFC] p-4">
                <p className="mb-2 text-xs font-bold uppercase text-[#8A9AAF]">
                  Message
                </p>

                <p className="whitespace-pre-wrap text-sm leading-7 text-[#536B89]">
                  {selectedRequest.message || "No message provided."}
                </p>
              </div>

              {/* Update Status */}
              <div>
                <label
                  htmlFor="demo-status"
                  className="mb-2 block text-sm font-semibold text-[#111827]"
                >
                  Update Request Status
                </label>

                <select
                  id="demo-status"
                  value={selectedRequest.status}
                  disabled={actionLoading}
                  onChange={(event) =>
                    handleUpdateStatus(
                      selectedRequest._id,
                      event.target.value
                    )
                  }
                  className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0CA6B7] disabled:opacity-50"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Admin Notes */}
              <AdminNotes
                key={selectedRequest._id}
                request={selectedRequest}
                loading={actionLoading}
                onSave={handleUpdateNotes}
              />

              {/* Modal Actions */}
              <div className="flex flex-wrap justify-end gap-3">
                <a
                  href={`mailto:${selectedRequest.email}?subject=${encodeURIComponent(
                    "Regarding your TRAKKO demo request"
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
                >
                  <Mail size={16} />
                  Reply via Email
                </a>

                <button
                  onClick={() => setSelectedRequest(null)}
                  className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(requestToDelete)}
        title="Delete Demo Request?"
        message={`Are you sure you want to delete the demo request from ${requestToDelete?.name}?`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setRequestToDelete(null)}
      />
    </div>
  );
};

// Admin Notes Component
const AdminNotes = ({ request, loading, onSave }) => {
  const [notes, setNotes] = useState(request.adminNotes || "");

  useEffect(() => {
    setNotes(request.adminNotes || "");
  }, [request.adminNotes]);

  const handleSave = () => {
    onSave(request._id, notes);
  };

  return (
    <div>
      <label
        htmlFor="admin-notes"
        className="mb-2 block text-sm font-semibold text-[#111827]"
      >
        Admin Notes
      </label>

      <textarea
        id="admin-notes"
        rows={3}
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Add internal notes..."
        className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
      />

      <button
        type="button"
        onClick={handleSave}
        disabled={loading || notes === (request.adminNotes || "")}
        className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#0CA6B7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#098B9A] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Save size={16} />
        )}

        Save Notes
      </button>
    </div>
  );
};

export default DemoRequests;