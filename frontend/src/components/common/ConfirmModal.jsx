import { AlertTriangle, X } from "lucide-react";

const ConfirmModal = ({
  isOpen,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  danger = true,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl p-6">

        <div className="flex items-start justify-between">

          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              danger ? "bg-red-50 text-red-500" : "bg-[#E8F8F9] text-[#0CA6B7]"
            }`}
          >
            <AlertTriangle size={24} />
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="text-gray-400 hover:text-gray-700"
            aria-label="Close confirmation"
          >
            <X size={21} />
          </button>

        </div>

        <h3 className="text-xl font-bold text-[#111827] mt-5">
          {title}
        </h3>

        <p className="text-sm leading-6 text-[#536B89] mt-2">
          {message}
        </p>

        <div className="flex items-center justify-end gap-3 mt-7">

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl border border-[#E5EAF0] text-[#536B89] font-semibold text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`px-5 py-2.5 rounded-xl text-white font-semibold text-sm disabled:opacity-50 ${
              danger
                ? "bg-red-500 hover:bg-red-600"
                : "bg-[#0CA6B7] hover:bg-[#098B9A]"
            }`}
          >
            {loading ? "Please wait..." : confirmText}
          </button>

        </div>

      </div>

    </div>
  );
};

export default ConfirmModal;