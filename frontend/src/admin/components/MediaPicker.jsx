import { useCallback, useEffect, useRef, useState } from "react";

import {
  X,
  Search,
  Image as ImageIcon,
  Check,
  Loader2,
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

  const requestId = useRef(0);

  // ======================================
  // FETCH MEDIA
  // ======================================

  const fetchMedia = useCallback(async () => {
    const currentRequest = ++requestId.current;

    try {
      setLoading(true);
      setError("");

      const result = await getMedia({
        page,
        limit: 20,
        search: search.trim(),
      });

      // Support both common response formats.
      const mediaList = Array.isArray(result?.media)
        ? result.media
        : Array.isArray(result)
          ? result
          : [];

      if (currentRequest !== requestId.current) return;

      setMedia(mediaList);

      setPagination(
        result?.pagination || {
          total: mediaList.length,
          totalPages: 1,
        }
      );

      setSelected((previous) => {
        if (previous) {
          const existing = mediaList.find(
            (item) => item._id === previous._id
          );

          if (existing) return existing;
        }

        if (selectedUrl) {
          return (
            mediaList.find(
              (item) => item.url === selectedUrl
            ) || null
          );
        }

        return null;
      });
    } catch (err) {
      if (currentRequest !== requestId.current) return;

      console.error("Media loading error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load media."
      );

      setMedia([]);
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, [page, search, selectedUrl]);

  // ======================================
  // LOAD MEDIA WHEN OPEN
  // ======================================

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      fetchMedia();
    }, 300);

    return () => clearTimeout(timer);
  }, [isOpen, fetchMedia]);

  // ======================================
  // RESET WHEN CLOSED
  // ======================================

  useEffect(() => {
    if (!isOpen) {
      requestId.current += 1;

      setSelected(null);
      setSearch("");
      setPage(1);
      setError("");
      setLoading(false);
    }
  }, [isOpen]);

  // ======================================
  // SELECT IMAGE
  // ======================================

  const handleSelect = () => {
    if (!selected) return;

    const imageUrl = selected.url;
    const publicId = selected.publicId;

    if (!imageUrl || !publicId) {
      setError(
        "Selected image is missing its Cloudinary URL or Public ID."
      );
      return;
    }

    onSelect({
      url: imageUrl,
      publicId,
      name: selected.name || "",
      _id: selected._id,
    });

    onClose();
  };

  // ======================================
  // IMAGE SELECTION
  // ======================================

  const handleImageClick = (item) => {
    setError("");
    setSelected(item);
  };

  // ======================================
  // CLOSE ON ESCAPE
  // ======================================

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // ======================================
  // MAIN UI
  // ======================================

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-3 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* HEADER */}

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
            aria-label="Close media picker"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <X size={21} />
          </button>
        </div>

        {/* SEARCH */}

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
                setSelected(null);
              }}
              placeholder="Search images..."
              className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#0CA6B7]"
            />
          </div>
        </div>

        {/* MEDIA GRID */}

        <div className="min-h-[300px] flex-1 overflow-y-auto p-5">
          {error && (
            <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              <span>{error}</span>

              <button
                type="button"
                onClick={fetchMedia}
                className="shrink-0 font-semibold underline"
              >
                Retry
              </button>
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
                  selected?._id === item._id;

                return (
                  <button
                    type="button"
                    key={item._id}
                    onClick={() => handleImageClick(item)}
                    aria-pressed={isSelected}
                    className={`relative overflow-hidden rounded-xl border-2 text-left transition ${
                      isSelected
                        ? "border-[#0CA6B7] ring-2 ring-[#0CA6B7]/20"
                        : "border-[#E5EAF0] hover:border-[#7DD8DC]"
                    }`}
                  >
                    <div className="aspect-square bg-[#F7FAFC]">
                      <img
                        src={item.url}
                        alt={item.name || "Media image"}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="truncate p-2 text-xs font-medium text-[#536B89]">
                      {item.name || "Untitled image"}
                    </div>

                    {isSelected && (
                      <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0CA6B7] text-white shadow">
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

        {/* PAGINATION */}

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
                className="rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm transition hover:bg-gray-50 disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={
                  page >= pagination.totalPages || loading
                }
                onClick={() => setPage((value) => value + 1)}
                className="rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm transition hover:bg-gray-50 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* FOOTER */}

        <div className="flex flex-col-reverse justify-between gap-3 border-t border-[#E5EAF0] p-5 sm:flex-row sm:items-center">
          <p className="text-xs text-[#8A9AAF]">
            {selected
              ? `Selected: ${selected.name || "Image"}`
              : "No image selected"}
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89] transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!selected || loading}
              onClick={handleSelect}
              className="rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#098B9A] disabled:cursor-not-allowed disabled:opacity-40"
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