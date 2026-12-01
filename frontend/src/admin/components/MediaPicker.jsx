import { useCallback, useEffect, useState } from "react";

import {
  X,
  Search,
  Image as ImageIcon,
  Check,
  Loader2,
  Upload,
  RefreshCw,
} from "lucide-react";

import { getMedia } from "../../services/mediaService";

const MediaPicker = ({
  isOpen,
  onClose,
  onSelect,
  selectedUrl = "",
}) => {
  const [media, setMedia] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  const fetchMedia = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getMedia({
        page,
        limit: 20,
        search,
      });

      setMedia(result.media || []);
      setPagination(
        result.pagination || {
          total: 0,
          totalPages: 0,
        }
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load media."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(fetchMedia, 300);

    return () => clearTimeout(timer);
  }, [isOpen, fetchMedia]);

  useEffect(() => {
    if (!isOpen) {
      setSelected(null);
      setSearch("");
      setPage(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelect = () => {
    if (!selected) return;

    onSelect({
      url: selected.url,
      publicId: selected.publicId,
      name: selected.name,
      _id: selected._id,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-3 sm:p-6">

      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5EAF0] p-5">

          <div>
            <h2 className="text-xl font-extrabold text-[#111827]">
              Select Image
            </h2>

            <p className="mt-1 text-sm text-[#536B89]">
              Choose an image from your Media Library.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={21} />
          </button>

        </div>

        {/* Search */}
        <div className="border-b border-[#E5EAF0] p-5">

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
                setPage(1);
              }}
              placeholder="Search images..."
              className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
            />

          </div>

        </div>

        {/* Media Grid */}
        <div className="min-h-[300px] flex-1 overflow-y-auto p-5">

          {error && (
            <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {loading ? (

            <div className="flex min-h-[250px] items-center justify-center">
              <Loader2
                size={32}
                className="animate-spin text-[#0CA6B7]"
              />
            </div>

          ) : media.length > 0 ? (

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

              {media.map((item) => {
                const isSelected =
                  selected?._id === item._id ||
                  (!selected && selectedUrl === item.url);

                return (
                  <button
                    type="button"
                    key={item._id}
                    onClick={() => setSelected(item)}
                    className={`relative overflow-hidden rounded-xl border-2 text-left transition ${
                      isSelected
                        ? "border-[#0CA6B7] ring-2 ring-[#0CA6B7]/20"
                        : "border-[#E5EAF0] hover:border-[#7DD8DC]"
                    }`}
                  >

                    <div className="aspect-square bg-[#F7FAFC]">

                      <img
                        src={item.url}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />

                    </div>

                    <div className="truncate p-2 text-xs font-medium text-[#536B89]">
                      {item.name}
                    </div>

                    {isSelected && (
                      <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0CA6B7] text-white">
                        <Check size={16} />
                      </div>
                    )}

                  </button>
                );
              })}

            </div>

          ) : (

            <div className="flex min-h-[250px] flex-col items-center justify-center text-center">

              <ImageIcon
                size={40}
                className="text-[#A7B5C7]"
              />

              <h3 className="mt-4 font-bold text-[#111827]">
                No images found
              </h3>

              <p className="mt-2 text-sm text-[#8A9AAF]">
                Upload images from the Media Library first.
              </p>

            </div>

          )}

        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#E5EAF0] px-5 py-3">

            <span className="text-xs text-[#536B89]">
              Page {page} of {pagination.totalPages}
            </span>

            <div className="flex gap-2">

              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((value) => value - 1)}
                className="rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={
                  page >= pagination.totalPages || loading
                }
                onClick={() => setPage((value) => value + 1)}
                className="rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>

            </div>

          </div>
        )}

        {/* Footer */}
        <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#E5EAF0] p-5 sm:flex-row sm:items-center">

          <p className="text-xs text-[#8A9AAF]">
            {selected ? `Selected: ${selected.name}` : "No image selected"}
          </p>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89]"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!selected && !selectedUrl}
              onClick={handleSelect}
              className="rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Select Image
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MediaPicker;