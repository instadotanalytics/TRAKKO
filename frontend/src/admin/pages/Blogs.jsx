import { useCallback, useEffect, useState } from "react";

import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  FileText,
  Globe,
  FileEdit,
  Loader2,
  RefreshCw,
  Star,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  getAdminBlogs,
  deleteBlog,
} from "../../services/blogService";

import ConfirmModal from "../../components/common/ConfirmModal";

const Blogs = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0,
  });

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 0,
    total: 0,
  });

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [blogToDelete, setBlogToDelete] = useState(null);

  // ======================================
  // FETCH BLOGS
  // ======================================

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getAdminBlogs({
        page,
        limit: 10,
        search,
        status,
      });

      setBlogs(result.blogs || []);

      setStats(
        result.stats || {
          total: 0,
          published: 0,
          drafts: 0,
        }
      );

      setPagination(
        result.pagination || {
          page: 1,
          totalPages: 0,
          total: 0,
        }
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load blogs."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    const timer = setTimeout(fetchBlogs, 350);

    return () => clearTimeout(timer);
  }, [fetchBlogs]);

  // ======================================
  // DELETE BLOG
  // ======================================

  const handleDelete = async () => {
    if (!blogToDelete) return;

    try {
      setDeleting(true);

      await deleteBlog(blogToDelete._id);

      setBlogToDelete(null);

      await fetchBlogs();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete blog."
      );
    } finally {
      setDeleting(false);
    }
  };

  // ======================================
  // DATE FORMAT
  // ======================================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ======================================
  // STATUS BADGE
  // ======================================

  const StatusBadge = ({ value }) => {
    const published = value === "published";

    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          published
            ? "bg-green-50 text-green-700"
            : "bg-orange-50 text-orange-700"
        }`}
      >
        {published ? "Published" : "Draft"}
      </span>
    );
  };

  // ======================================
  // STAT CARD
  // ======================================

  const StatCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-[#536B89]">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-extrabold text-[#111827]">
            {value}
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F9] text-[#0CA6B7]">
          <Icon size={23} />
        </div>

      </div>

    </div>
  );

  // ======================================
  // MAIN UI
  // ======================================

  return (
    <div className="space-y-7">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-extrabold text-[#111827]">
            Blog Management
          </h1>

          <p className="mt-2 text-sm text-[#536B89]">
            Create, manage and publish your website blogs.
          </p>
        </div>

        <div className="flex gap-3">

          <button
            onClick={fetchBlogs}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm font-semibold text-[#536B89]"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />

            Refresh
          </button>

          <button
            onClick={() => navigate("/admin/blogs/create")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
          >
            <Plus size={18} />

            Create Blog
          </button>

        </div>

      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <StatCard
          title="Total Blogs"
          value={stats.total}
          icon={FileText}
        />

        <StatCard
          title="Published Blogs"
          value={stats.published}
          icon={Globe}
        />

        <StatCard
          title="Draft Blogs"
          value={stats.drafts}
          icon={FileEdit}
        />

      </div>

      {/* FILTERS */}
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
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search blogs..."
              className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
            />

          </div>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
          >
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

        </div>

      </div>

      {/* BLOG TABLE */}
      <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-[#F7FAFC]">

              <tr className="text-xs uppercase tracking-wide text-[#8A9AAF]">

                <th className="px-5 py-4">Blog</th>

                <th className="px-5 py-4">Category</th>

                <th className="px-5 py-4">Status</th>

                <th className="px-5 py-4">Date</th>

                <th className="px-5 py-4">Featured</th>

                <th className="px-5 py-4 text-right">Actions</th>

              </tr>

            </thead>

            <tbody className="divide-y divide-[#E5EAF0]">

              {loading ? (

                <tr>
                  <td colSpan="6" className="py-16 text-center">

                    <Loader2
                      size={30}
                      className="mx-auto animate-spin text-[#0CA6B7]"
                    />

                    <p className="mt-3 text-sm text-[#8A9AAF]">
                      Loading blogs...
                    </p>

                  </td>
                </tr>

              ) : blogs.length > 0 ? (

                blogs.map((blog) => (

                  <tr key={blog._id} className="hover:bg-[#F7FAFC]">

                    {/* BLOG */}
                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#F1F5F9]">

                          {blog.featuredImage ? (
                            <img
                              src={blog.featuredImage}
                              alt={blog.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-[#A7B5C7]">
                              <FileText size={22} />
                            </div>
                          )}

                        </div>

                        <div className="max-w-[260px]">

                          <h3 className="truncate text-sm font-bold text-[#111827]">
                            {blog.title}
                          </h3>

                          <p className="mt-1 truncate text-xs text-[#8A9AAF]">
                            /{blog.slug}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4 text-sm text-[#536B89]">
                      {blog.category?.name || "Uncategorized"}
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <StatusBadge value={blog.status} />
                    </td>

                    {/* DATE */}
                    <td className="px-5 py-4 text-sm text-[#536B89]">
                      {formatDate(blog.publishedAt || blog.updatedAt)}
                    </td>

                    {/* FEATURED */}
                    <td className="px-5 py-4">

                      {blog.isFeatured ? (
                        <Star
                          size={18}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ) : (
                        <span className="text-xs text-[#A7B5C7]">
                          —
                        </span>
                      )}

                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">

                      <div className="flex justify-end gap-2">

                        <button
                          onClick={() =>
                            navigate(`/blogs/${blog.slug}`)
                          }
                          title="Preview"
                          className="rounded-lg p-2 text-[#536B89] hover:bg-gray-100"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/admin/blogs/edit/${blog._id}`)
                          }
                          title="Edit"
                          className="rounded-lg p-2 text-[#0CA6B7] hover:bg-[#E8F8F9]"
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          onClick={() => setBlogToDelete(blog)}
                          title="Delete"
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="6" className="py-16 text-center">

                    <FileText
                      size={38}
                      className="mx-auto text-[#A7B5C7]"
                    />

                    <h3 className="mt-4 font-bold text-[#111827]">
                      No blogs found
                    </h3>

                    <p className="mt-2 text-sm text-[#8A9AAF]">
                      Create your first blog to get started.
                    </p>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#E5EAF0] p-5">

            <p className="text-sm text-[#536B89]">
              Page {page} of {pagination.totalPages}
            </p>

            <div className="flex gap-2">

              <button
                disabled={page <= 1 || loading}
                onClick={() => setPage((value) => value - 1)}
                className="rounded-lg border border-[#E5EAF0] px-4 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={
                  page >= pagination.totalPages || loading
                }
                onClick={() => setPage((value) => value + 1)}
                className="rounded-lg border border-[#E5EAF0] px-4 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>

            </div>

          </div>
        )}

      </div>

      {/* DELETE CONFIRMATION */}
      <ConfirmModal
        isOpen={Boolean(blogToDelete)}
        title="Delete Blog?"
        message={`Are you sure you want to delete "${blogToDelete?.title}"? This action cannot be undone.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => {
          if (!deleting) setBlogToDelete(null);
        }}
      />

    </div>
  );
};

export default Blogs;