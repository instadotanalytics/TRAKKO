import {
  X,
  Calendar,
  User,
  FolderOpen,
  Globe,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

import BlogStatusBadge from "./BlogStatusBadge";

const BlogViewModal = ({ isOpen, blog, onClose }) => {
  if (!isOpen || !blog) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4">

      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5EAF0] bg-white px-6 py-5">

          <div>
            <h2 className="text-xl font-extrabold text-[#111827]">
              Blog Details
            </h2>

            <p className="mt-1 text-xs text-[#8A9AAF]">
              View complete article information
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <X size={22} />
          </button>

        </div>

        <div className="space-y-6 p-6">

          {/* Featured Image */}
          <div className="overflow-hidden rounded-xl bg-[#F7FAFC]">

            {blog.image ? (
              <img
                src={blog.image}
                alt={blog.title || "Blog featured image"}
                className="max-h-80 w-full object-cover"
              />
            ) : (
              <div className="flex h-48 flex-col items-center justify-center gap-3 text-[#8A9AAF]">
                <ImageIcon size={40} />
                <p className="text-sm">No featured image available</p>
              </div>
            )}

          </div>

          {/* Title */}
          <div>

            <div className="mb-3 flex flex-wrap items-center gap-3">

              <BlogStatusBadge status={blog.status} />

              <span className="rounded-full bg-[#E8F8F9] px-3 py-1.5 text-xs font-semibold text-[#0CA6B7]">
                {blog.category || "Uncategorized"}
              </span>

            </div>

            <h1 className="text-2xl font-extrabold leading-tight text-[#111827] sm:text-3xl">
              {blog.title}
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#536B89]">
              {blog.excerpt || "No short description available."}
            </p>

          </div>

          {/* Meta Information */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E5EAF0] bg-[#F7FAFC] p-5 sm:grid-cols-3">

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-white p-2 text-[#0CA6B7]">
                <User size={18} />
              </div>

              <div>
                <p className="text-xs text-[#8A9AAF]">Author</p>
                <p className="text-sm font-semibold text-[#111827]">
                  {blog.author || "Admin"}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-white p-2 text-[#0CA6B7]">
                <Calendar size={18} />
              </div>

              <div>
                <p className="text-xs text-[#8A9AAF]">Publish Date</p>
                <p className="text-sm font-semibold text-[#111827]">
                  {blog.date || "Not available"}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-white p-2 text-[#0CA6B7]">
                <FolderOpen size={18} />
              </div>

              <div>
                <p className="text-xs text-[#8A9AAF]">Category</p>
                <p className="text-sm font-semibold text-[#111827]">
                  {blog.category || "Uncategorized"}
                </p>
              </div>

            </div>

          </div>

          {/* Slug */}
          <div>
            <h3 className="mb-2 flex items-center gap-2 font-bold text-[#111827]">
              <Globe size={17} className="text-[#0CA6B7]" />
              Blog URL
            </h3>

            <div className="break-all rounded-xl border border-[#E5EAF0] bg-[#F7FAFC] p-4 text-sm text-[#536B89]">
              /blogs/{blog.slug}
            </div>
          </div>

          {/* Blog Content */}
          <div>

            <h3 className="mb-3 flex items-center gap-2 font-bold text-[#111827]">
              <FileText size={17} className="text-[#0CA6B7]" />
              Blog Content
            </h3>

            <div className="whitespace-pre-wrap rounded-xl border border-[#E5EAF0] p-5 text-sm leading-8 text-[#536B89]">
              {blog.content || "No blog content available."}
            </div>

          </div>

          {/* SEO Details */}
          <div className="rounded-xl border border-[#E5EAF0] p-5">

            <h3 className="mb-4 font-bold text-[#111827]">
              SEO Information
            </h3>

            <div className="space-y-4">

              <div>
                <p className="mb-1 text-xs font-semibold uppercase text-[#8A9AAF]">
                  SEO Title
                </p>

                <p className="text-sm text-[#536B89]">
                  {blog.seoTitle || "Not provided"}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase text-[#8A9AAF]">
                  SEO Description
                </p>

                <p className="text-sm leading-6 text-[#536B89]">
                  {blog.seoDescription || "Not provided"}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="sticky bottom-0 flex justify-end border-t border-[#E5EAF0] bg-white px-6 py-4">

          <button
            onClick={onClose}
            className="rounded-xl bg-[#0CA6B7] px-6 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
          >
            Close Preview
          </button>

        </div>

      </div>

    </div>
  );
};

export default BlogViewModal;