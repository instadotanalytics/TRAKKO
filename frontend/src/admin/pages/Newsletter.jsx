import { useCallback, useEffect, useState } from "react";

import {
  Search,
  Download,
  Trash2,
  Mail,
  Users,
  UserCheck,
  UserX,
  Calendar,
  X,
  Eye,
  RefreshCw,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import AdminStatsCard from "../components/AdminStatsCard";
import ConfirmModal from "../../components/common/ConfirmModal";

import {
  getSubscribers,
  updateSubscriber,
  deleteSubscriber as deleteSubscriberAPI,
} from "../../services/newsletterService";

// Date formatter
const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Email initial
const getEmailInitial = (email) => {
  return email?.charAt(0)?.toUpperCase() || "N";
};

// Error message helper
const getErrorMessage = (error, fallback) => {
  return error.response?.data?.message || error.message || fallback;
};

const Newsletter = () => {
  const [subscribers, setSubscribers] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [selectedSubscriber, setSelectedSubscriber] = useState(null);
  const [subscriberToDelete, setSubscriberToDelete] = useState(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 0,
  });

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });

  // ======================================
  // FETCH SUBSCRIBERS
  // ======================================

  const fetchSubscribers = useCallback(
    async (page = pagination.page) => {
      try {
        setLoading(true);
        setError("");

        const result = await getSubscribers({
          page,
          limit: pagination.limit,
          search,
          status: statusFilter,
        });

        setSubscribers(result?.subscribers || []);

        setPagination(
          result?.pagination || {
            total: 0,
            page: 1,
            limit: 20,
            totalPages: 0,
          }
        );

        if (result?.stats) {
          setStats(result.stats);
        }
      } catch (err) {
        setError(
          getErrorMessage(
            err,
            "Unable to load newsletter subscribers."
          )
        );
      } finally {
        setLoading(false);
      }
    },
    [search, statusFilter, pagination.page, pagination.limit]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSubscribers(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search, statusFilter, fetchSubscribers]);

  // ======================================
  // UPDATE SUBSCRIBER STATUS
  // ======================================

  const handleStatusChange = async (subscriber, isActive) => {
    try {
      setActionLoading(true);
      setError("");
      setNotice("");

      const response = await updateSubscriber(subscriber._id, {
        isActive,
      });

      // Supports both raw API and normalized service responses
      const updatedSubscriber =
        response?.data?.subscriber ||
        response?.subscriber ||
        null;

      if (updatedSubscriber) {
        setSubscribers((previous) =>
          previous.map((item) =>
            item._id === subscriber._id
              ? updatedSubscriber
              : item
          )
        );

        setSelectedSubscriber((previous) =>
          previous?._id === subscriber._id
            ? updatedSubscriber
            : previous
        );
      }

      setNotice(
        isActive
          ? "Subscriber activated successfully."
          : "Subscriber unsubscribed successfully."
      );

      await fetchSubscribers(pagination.page);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to update subscriber status."
        )
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ======================================
  // DELETE SUBSCRIBER
  // ======================================

  const handleDelete = async () => {
    if (!subscriberToDelete) return;

    try {
      setActionLoading(true);
      setError("");
      setNotice("");

      await deleteSubscriberAPI(subscriberToDelete._id);

      const deletedSubscriber = subscriberToDelete;

      const updatedTotal = Math.max(0, pagination.total - 1);

      const currentPage =
        subscribers.length === 1 && pagination.page > 1
          ? pagination.page - 1
          : pagination.page;

      setSubscriberToDelete(null);

      if (selectedSubscriber?._id === deletedSubscriber._id) {
        setSelectedSubscriber(null);
      }

      setNotice("Subscriber deleted successfully.");

      setStats((previous) => ({
        total: Math.max(0, previous.total - 1),
        active: deletedSubscriber.isActive
          ? Math.max(0, previous.active - 1)
          : previous.active,
        inactive: !deletedSubscriber.isActive
          ? Math.max(0, previous.inactive - 1)
          : previous.inactive,
      }));

      setPagination((previous) => ({
        ...previous,
        total: updatedTotal,
      }));

      await fetchSubscribers(currentPage);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to delete subscriber."
        )
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ======================================
  // EXPORT CSV
  // ======================================

  const exportCSV = () => {
    if (!subscribers.length) {
      setError("No subscribers available to export.");
      return;
    }

    const headers = [
      "Email",
      "Subscription Date",
      "Status",
      "Source",
      "Unsubscribed Date",
    ];

    const rows = subscribers.map((item) => [
      item.email,
      formatDate(item.subscribedAt || item.createdAt),
      item.isActive ? "Subscribed" : "Unsubscribed",
      item.source || "website",
      formatDate(item.unsubscribedAt),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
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
    link.download = "trakko-newsletter-subscribers.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ======================================
  // PAGINATION
  // ======================================

  const handlePageChange = (newPage) => {
    if (
      newPage < 1 ||
      newPage > pagination.totalPages ||
      newPage === pagination.page
    ) {
      return;
    }

    fetchSubscribers(newPage);
  };

  // ======================================
  // LOADING SCREEN
  // ======================================

  if (loading && subscribers.length === 0) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={35}
            className="mx-auto animate-spin text-[#0CA6B7]"
          />

          <p className="mt-3 text-sm text-[#536B89]">
            Loading newsletter subscribers...
          </p>
        </div>
      </div>
    );
  }

  // ======================================
  // MAIN UI
  // ======================================

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-[#111827]">
            Newsletter Subscribers
          </h2>

          <p className="mt-2 text-sm text-[#536B89]">
            Manage people subscribed to TRAKKO updates.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => fetchSubscribers(pagination.page)}
            disabled={loading || actionLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={exportCSV}
            disabled={subscribers.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {/* Success Message */}
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {notice}

          <button onClick={() => setNotice("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <AdminStatsCard
          title="Total Subscribers"
          value={stats.total}
          icon={Users}
          description="Total database subscribers"
        />

        <AdminStatsCard
          title="Active Subscribers"
          value={stats.active}
          icon={UserCheck}
          description="Currently subscribed"
        />

        <AdminStatsCard
          title="Unsubscribed"
          value={stats.inactive}
          icon={UserX}
          description="Inactive subscribers"
        />
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
              placeholder="Search email address..."
              className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
            }}
            className="rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
          >
            <option value="">All Subscribers</option>
            <option value="active">Subscribed</option>
            <option value="inactive">Unsubscribed</option>
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-[#8A9AAF]">
            Showing {subscribers.length} of {pagination.total}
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

      {/* Subscribers Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px]">

            <thead>
              <tr className="border-b border-[#E5EAF0] bg-[#F7FAFC]">
                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-[#536B89]">
                  Subscriber
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-[#536B89]">
                  Subscription Date
                </th>

                <th className="px-6 py-4 text-left text-xs font-bold uppercase text-[#536B89]">
                  Status
                </th>

                <th className="px-6 py-4 text-center text-xs font-bold uppercase text-[#536B89]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {subscribers.map((subscriber) => (
                <tr
                  key={subscriber._id}
                  className="border-b border-[#E5EAF0] last:border-0 hover:bg-[#F7FAFC]"
                >

                  {/* Subscriber */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F8F9] font-bold text-[#0CA6B7]">
                        {getEmailInitial(subscriber.email)}
                      </div>

                      <div>
                        <p className="text-sm font-bold text-[#111827]">
                          {subscriber.email}
                        </p>

                        <p className="mt-1 text-xs text-[#8A9AAF]">
                          {subscriber.source || "website"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-5">
                    <span className="flex items-center gap-2 text-sm text-[#536B89]">
                      <Calendar size={15} />

                      {formatDate(
                        subscriber.subscribedAt ||
                          subscriber.createdAt
                      )}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">
                    <select
                      value={
                        subscriber.isActive
                          ? "active"
                          : "inactive"
                      }
                      disabled={actionLoading}
                      onChange={(event) =>
                        handleStatusChange(
                          subscriber,
                          event.target.value === "active"
                        )
                      }
                      className={`rounded-full border px-3 py-2 text-xs font-semibold outline-none disabled:opacity-50 ${
                        subscriber.isActive
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-red-200 bg-red-50 text-red-600"
                      }`}
                    >
                      <option value="active">
                        Subscribed
                      </option>

                      <option value="inactive">
                        Unsubscribed
                      </option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() =>
                          setSelectedSubscriber(subscriber)
                        }
                        title="View Subscriber"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() =>
                          setSubscriberToDelete(subscriber)
                        }
                        title="Delete Subscriber"
                        disabled={actionLoading}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {subscribers.length === 0 && !loading && (
            <div className="py-16 text-center">
              <Mail
                size={36}
                className="mx-auto text-[#8A9AAF]"
              />

              <p className="mt-4 font-semibold text-[#111827]">
                No subscribers found
              </p>

              <p className="mt-2 text-sm text-[#8A9AAF]">
                New newsletter subscriptions will appear here.
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex flex-col gap-3 border-t border-[#E5EAF0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#536B89]">
              Page {pagination.page} of {pagination.totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  handlePageChange(pagination.page - 1)
                }
                disabled={pagination.page <= 1 || loading}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm text-[#536B89] disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                onClick={() =>
                  handlePageChange(pagination.page + 1)
                }
                disabled={
                  pagination.page >= pagination.totalPages ||
                  loading
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm text-[#536B89] disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* View Subscriber Modal */}
      {selectedSubscriber && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#111827]">
                Subscriber Details
              </h3>

              <button
                onClick={() => setSelectedSubscriber(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-5">

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F8F9] text-xl font-bold text-[#0CA6B7]">
                  {getEmailInitial(selectedSubscriber.email)}
                </div>

                <div>
                  <h4 className="font-bold text-[#111827]">
                    {selectedSubscriber.email}
                  </h4>

                  <p className="text-sm text-[#536B89]">
                    Newsletter Subscriber
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="rounded-xl bg-[#F7FAFC] p-4">

                <p className="text-xs text-[#8A9AAF]">
                  Subscription Date
                </p>

                <p className="mt-1 font-semibold text-[#111827]">
                  {formatDate(
                    selectedSubscriber.subscribedAt ||
                      selectedSubscriber.createdAt
                  )}
                </p>

                <p className="mt-4 text-xs text-[#8A9AAF]">
                  Subscription Status
                </p>

                <p
                  className={`mt-1 font-semibold ${
                    selectedSubscriber.isActive
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {selectedSubscriber.isActive
                    ? "Subscribed"
                    : "Unsubscribed"}
                </p>

                <p className="mt-4 text-xs text-[#8A9AAF]">
                  Subscription Source
                </p>

                <p className="mt-1 font-semibold text-[#111827]">
                  {selectedSubscriber.source || "website"}
                </p>

                {selectedSubscriber.unsubscribedAt && (
                  <>
                    <p className="mt-4 text-xs text-[#8A9AAF]">
                      Unsubscribed Date
                    </p>

                    <p className="mt-1 font-semibold text-[#111827]">
                      {formatDate(
                        selectedSubscriber.unsubscribedAt
                      )}
                    </p>
                  </>
                )}
              </div>

              {/* Send Email */}
              <a
                href={`mailto:${selectedSubscriber.email}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
              >
                <Mail size={17} />
                Send Email
              </a>

              {/* Close */}
              <button
                onClick={() => setSelectedSubscriber(null)}
                className="w-full rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(subscriberToDelete)}
        title="Delete Subscriber?"
        message={`Are you sure you want to delete ${subscriberToDelete?.email}?`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setSubscriberToDelete(null)}
      />
    </div>
  );
};

export default Newsletter;