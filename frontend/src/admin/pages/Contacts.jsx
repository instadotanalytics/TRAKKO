import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Search,
  Eye,
  Trash2,
  Download,
  MessageSquare,
  X,
  Mail,
  Phone,
  Calendar,
  User,
  Filter,
  RefreshCw,
  Loader2,
  AlertCircle,
} from "lucide-react";

import AdminStatsCard from "../components/AdminStatsCard";
import AdminTable from "../components/AdminTable";

import Badge from "../../components/common/Badge";
import ConfirmModal from "../../components/common/ConfirmModal";

import {
  getContacts,
  updateContact,
  deleteContact as deleteContactAPI,
} from "../../services/contactService";

const statusOptions = [
  { label: "New", value: "new" },
  { label: "In Progress", value: "in-progress" },
  { label: "Resolved", value: "resolved" },
  { label: "Closed", value: "closed" },
];

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Contacts = () => {
  const [contacts, setContacts] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [selectedContact, setSelectedContact] = useState(null);
  const [contactToDelete, setContactToDelete] = useState(null);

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

  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getContacts({
        page: 1,
        limit: 100,
        search,
        status: statusFilter,
      });

      setContacts(result.contacts || []);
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
          "Unable to load contact enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchContacts, 350);
    return () => clearTimeout(timer);
  }, [fetchContacts]);

  const stats = useMemo(() => {
    return {
      total: pagination.total,
      new: contacts.filter((c) => c.status === "new").length,
      progress: contacts.filter((c) => c.status === "in-progress").length,
      resolved: contacts.filter((c) => c.status === "resolved").length,
    };
  }, [contacts, pagination.total]);

  const statusVariant = (status) => {
    if (status === "new") return "info";
    if (status === "in-progress") return "warning";
    return "success";
  };

  const statusLabel = (status) => {
    const option = statusOptions.find((item) => item.value === status);
    return option?.label || status;
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      setActionLoading(true);
      setError("");
      setNotice("");

      const response = await updateContact(id, { status });
      const updatedContact = response.data?.contact;

      if (updatedContact) {
        setContacts((previous) =>
          previous.map((contact) =>
            contact._id === id ? updatedContact : contact
          )
        );

        setSelectedContact(updatedContact);
      } else {
        await fetchContacts();
      }

      setNotice("Contact status updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update contact status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!contactToDelete) return;

    try {
      setActionLoading(true);
      setError("");

      await deleteContactAPI(contactToDelete._id);

      setContacts((previous) =>
        previous.filter(
          (contact) => contact._id !== contactToDelete._id
        )
      );

      if (selectedContact?._id === contactToDelete._id) {
        setSelectedContact(null);
      }

      setPagination((previous) => ({
        ...previous,
        total: Math.max(0, previous.total - 1),
      }));

      setContactToDelete(null);
      setNotice("Contact enquiry deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete contact enquiry."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const exportContacts = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Company",
      "Subject",
      "Message",
      "Date",
      "Status",
    ];

    const rows = contacts.map((contact) => [
      contact.name,
      contact.email,
      contact.phone,
      contact.company,
      contact.subject,
      contact.message,
      formatDate(contact.createdAt),
      statusLabel(contact.status),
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
    link.download = "trakko-contact-inquiries.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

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
      key: "subject",
      label: "Subject",
      render: (row) => row.subject || "General Enquiry",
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

  if (loading && contacts.length === 0) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={35}
            className="mx-auto animate-spin text-[#0CA6B7]"
          />
          <p className="mt-3 text-sm text-[#536B89]">
            Loading contact enquiries...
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
            Contact Inquiries
          </h2>

          <p className="mt-2 text-sm text-[#536B89]">
            Manage messages received through your website contact form.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchContacts}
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
            onClick={exportContacts}
            disabled={contacts.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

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
          title="Total Inquiries"
          value={stats.total}
          icon={MessageSquare}
          description="All database records"
        />

        <AdminStatsCard
          title="New Inquiries"
          value={stats.new}
          icon={MessageSquare}
          description="New enquiries loaded"
        />

        <AdminStatsCard
          title="In Progress"
          value={stats.progress}
          icon={Mail}
          description="Being handled"
        />

        <AdminStatsCard
          title="Resolved"
          value={stats.resolved}
          icon={MessageSquare}
          description="Resolved enquiries"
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
              placeholder="Search by name, email or subject..."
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
              onChange={(event) => setStatusFilter(event.target.value)}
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
            Showing {contacts.length} of {pagination.total} inquiries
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

      {/* Inquiries Table */}
      <section>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#111827]">
            All Inquiries
          </h3>
        </div>

        <AdminTable
          columns={columns}
          data={contacts}
          rowKey="_id"
          emptyMessage="No contact inquiries found."
          renderActions={(contact) => (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSelectedContact(contact)}
                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                title="View Details"
              >
                <Eye size={17} />
              </button>

              <button
                onClick={() => setContactToDelete(contact)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                title="Delete Inquiry"
              >
                <Trash2 size={17} />
              </button>
            </div>
          )}
        />
      </section>

      {/* Inquiry Details Modal */}
      {selectedContact && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#111827]">
                  Inquiry Details
                </h3>

                <p className="mt-1 text-xs text-[#8A9AAF]">
                  Review and update this inquiry.
                </p>
              </div>

              <button
                onClick={() => setSelectedContact(null)}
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
                    {selectedContact.name}
                  </h4>

                  <p className="text-xs text-[#8A9AAF]">
                    {selectedContact.subject || "General Enquiry"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Mail size={18} className="text-[#0CA6B7]" />
                {selectedContact.email}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Phone size={18} className="text-[#0CA6B7]" />
                {selectedContact.phone || "Not provided"}
              </div>

              <div className="flex items-center gap-3 text-sm text-[#536B89]">
                <Calendar size={18} className="text-[#0CA6B7]" />
                {formatDate(selectedContact.createdAt)}
              </div>

              {selectedContact.company && (
                <div className="text-sm text-[#536B89]">
                  <strong className="text-[#111827]">Company:</strong>{" "}
                  {selectedContact.company}
                </div>
              )}

              <div className="rounded-xl bg-[#F7FAFC] p-4">
                <p className="mb-2 text-xs font-bold uppercase text-[#8A9AAF]">
                  Message
                </p>

                <p className="whitespace-pre-wrap text-sm leading-7 text-[#536B89]">
                  {selectedContact.message}
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-status"
                  className="mb-2 block text-sm font-semibold text-[#111827]"
                >
                  Update Inquiry Status
                </label>

                <select
                  id="contact-status"
                  value={selectedContact.status}
                  disabled={actionLoading}
                  onChange={(event) =>
                    handleUpdateStatus(
                      selectedContact._id,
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

              <div className="flex flex-wrap justify-end gap-3">
                <a
                  href={`mailto:${selectedContact.email}?subject=${encodeURIComponent(
                    "Regarding your TRAKKO inquiry"
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
                >
                  <Mail size={16} />
                  Reply via Email
                </a>

                <button
                  onClick={() => setSelectedContact(null)}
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
        isOpen={Boolean(contactToDelete)}
        title="Delete Inquiry?"
        message={`Are you sure you want to delete the inquiry from ${contactToDelete?.name}?`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setContactToDelete(null)}
      />
    </div>
  );
};

export default Contacts;