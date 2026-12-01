import { AlertTriangle, Trash2, X } from "lucide-react";

const BlogDeleteModal = ({
  isOpen,
  blog,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen || !blog) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

        {/* Close */}
        <div className="flex justify-end">

          <button
            onClick={onCancel}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <X size={20} />
          </button>

        </div>

        {/* Icon */}
        <div className="flex justify-center">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertTriangle size={30} />
          </div>

        </div>

        {/* Content */}
        <div className="mt-5 text-center">

          <h2 className="text-xl font-extrabold text-[#111827]">
            Delete This Blog?
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#536B89]">
            Are you sure you want to delete this blog?
            This action cannot be undone.
          </p>

          <div className="mt-4 rounded-xl bg-[#F7FAFC] p-4 text-left">

            <p className="text-sm font-bold text-[#111827]">
              {blog.title}
            </p>

            <p className="mt-1 text-xs text-[#8A9AAF]">
              {blog.category || "Uncategorized"}
            </p>

          </div>

        </div>

        {/* Buttons */}
        <div className="mt-7 grid grid-cols-2 gap-3">

          <button
            onClick={onCancel}
            className="rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white hover:bg-red-600"
          >
            <Trash2 size={16} />
            Delete Blog
          </button>

        </div>

      </div>

    </div>
  );
};

export default BlogDeleteModal;