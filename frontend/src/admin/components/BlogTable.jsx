import {
  Eye,
  Pencil,
  Trash2,
  CheckCircle,
  Clock,
  FileText,
} from "lucide-react";

import BlogStatusBadge from "./BlogStatusBadge";

const BlogTable = ({
  blogs = [],
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  if (blogs.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5EAF0] bg-white px-6 py-16 text-center">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F8F9] text-[#0CA6B7]">
          <FileText size={26} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#111827]">
          No Blogs Found
        </h3>

        <p className="mt-2 text-sm text-[#536B89]">
          No blog records are available.
        </p>

      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto lg:block">

        <table className="w-full min-w-[950px]">

          <thead>
            <tr className="border-b border-[#E5EAF0] bg-[#F7FAFC]">

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#536B89]">
                Blog Details
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#536B89]">
                Category
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#536B89]">
                Author
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#536B89]">
                Date
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-[#536B89]">
                Status
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-[#536B89]">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {blogs.map((blog) => (
              <tr
                key={blog.id}
                className="border-b border-[#E5EAF0] last:border-0 hover:bg-[#F7FAFC]"
              >

                {/* Blog Details */}
                <td className="px-6 py-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#E8F8F9] text-[#0CA6B7]">

                      {blog.image ? (
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <FileText size={20} />
                      )}

                    </div>

                    <div className="max-w-xs">

                      <p className="line-clamp-1 text-sm font-bold text-[#111827]">
                        {blog.title}
                      </p>

                      <p className="mt-1 line-clamp-1 text-xs text-[#8A9AAF]">
                        /{blog.slug}
                      </p>

                    </div>

                  </div>

                </td>

                {/* Category */}
                <td className="px-6 py-5">

                  <span className="inline-flex rounded-lg bg-[#E8F8F9] px-3 py-1.5 text-xs font-semibold text-[#0CA6B7]">
                    {blog.category || "Uncategorized"}
                  </span>

                </td>

                {/* Author */}
                <td className="px-6 py-5">

                  <span className="text-sm font-medium text-[#536B89]">
                    {blog.author || "Admin"}
                  </span>

                </td>

                {/* Date */}
                <td className="px-6 py-5">

                  <span className="text-sm text-[#536B89]">
                    {blog.date || "-"}
                  </span>

                </td>

                {/* Status */}
                <td className="px-6 py-5">
                  <BlogStatusBadge status={blog.status} />
                </td>

                {/* Actions */}
                <td className="px-6 py-5">

                  <div className="flex items-center justify-center gap-1">

                    {/* View */}
                    <button
                      type="button"
                      onClick={() => onView?.(blog)}
                      title="View Blog"
                      aria-label={`View ${blog.title}`}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                    >
                      <Eye size={18} />
                    </button>

                    {/* Edit */}
                    <button
                      type="button"
                      onClick={() => onEdit?.(blog)}
                      title="Edit Blog"
                      aria-label={`Edit ${blog.title}`}
                      className="rounded-lg p-2 text-[#0CA6B7] transition hover:bg-[#E8F8F9]"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* Publish / Draft */}
                    <button
                      type="button"
                      onClick={() => onToggleStatus?.(blog)}
                      title={
                        blog.status === "Published"
                          ? "Move to Draft"
                          : "Publish Blog"
                      }
                      aria-label={`Change status of ${blog.title}`}
                      className="rounded-lg p-2 text-green-600 transition hover:bg-green-50"
                    >
                      {blog.status === "Published" ? (
                        <Clock size={18} />
                      ) : (
                        <CheckCircle size={18} />
                      )}
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => onDelete?.(blog)}
                      title="Delete Blog"
                      aria-label={`Delete ${blog.title}`}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Mobile Cards */}
      <div className="space-y-4 p-4 lg:hidden">

        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="rounded-xl border border-[#E5EAF0] p-4"
          >

            <div className="flex items-start gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#E8F8F9] text-[#0CA6B7]">

                {blog.image ? (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FileText size={20} />
                )}

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="line-clamp-2 text-sm font-bold text-[#111827]">
                  {blog.title}
                </h3>

                <p className="mt-1 text-xs text-[#8A9AAF]">
                  {blog.category}
                </p>

              </div>

            </div>

            <div className="mt-4 flex items-center justify-between">

              <BlogStatusBadge status={blog.status} />

              <span className="text-xs text-[#8A9AAF]">
                {blog.date || "-"}
              </span>

            </div>

            {/* Mobile Actions */}
            <div className="mt-4 grid grid-cols-4 gap-2 border-t border-[#E5EAF0] pt-4">

              <button
                type="button"
                onClick={() => onView?.(blog)}
                className="flex items-center justify-center gap-1 rounded-lg bg-blue-50 py-2 text-xs font-semibold text-blue-600"
              >
                <Eye size={15} />
                View
              </button>

              <button
                type="button"
                onClick={() => onEdit?.(blog)}
                className="flex items-center justify-center gap-1 rounded-lg bg-[#E8F8F9] py-2 text-xs font-semibold text-[#0CA6B7]"
              >
                <Pencil size={15} />
                Edit
              </button>

              <button
                type="button"
                onClick={() => onToggleStatus?.(blog)}
                className="flex items-center justify-center gap-1 rounded-lg bg-green-50 py-2 text-xs font-semibold text-green-600"
              >
                <CheckCircle size={15} />
                Status
              </button>

              <button
                type="button"
                onClick={() => onDelete?.(blog)}
                className="flex items-center justify-center gap-1 rounded-lg bg-red-50 py-2 text-xs font-semibold text-red-500"
              >
                <Trash2 size={15} />
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default BlogTable;