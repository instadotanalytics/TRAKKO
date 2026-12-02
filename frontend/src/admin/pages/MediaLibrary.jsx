import { useCallback, useEffect, useRef, useState } from "react";

import {
  Search,
  Upload,
  Trash2,
  Image as ImageIcon,
  X,
  Loader2,
  RefreshCw,
  Copy,
  Check,
  AlertCircle,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getMedia,
  uploadMedia,
  deleteMedia,
} from "../../services/mediaService";

import ConfirmModal from "../../components/common/ConfirmModal";

// ======================================
// HELPER FUNCTIONS
// ======================================

const formatSize = (bytes) => {
  if (!bytes) return "—";

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ======================================
// MEDIA LIBRARY COMPONENT
// ======================================

const MediaLibrary = () => {
  const fileInputRef = useRef(null);

  const [media, setMedia] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [selectedMedia, setSelectedMedia] = useState(null);
  const [mediaToDelete, setMediaToDelete] = useState(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 24,
    totalPages: 0,
  });

  // ======================================
  // FETCH MEDIA
  // ======================================

  const fetchMedia = useCallback(
    async (requestedPage = page) => {
      try {
        setLoading(true);
        setError("");

        const result = await getMedia({
          page: requestedPage,
          limit: 24,
          search: search.trim(),
        });

        const mediaItems = result?.media || [];
        const paginationData = result?.pagination || {};

        setMedia(mediaItems);

        setPagination({
          total: paginationData.total || 0,
          page: paginationData.page || requestedPage,
          limit: paginationData.limit || 24,
          totalPages: paginationData.totalPages || 0,
        });

        setPage(paginationData.page || requestedPage);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load media library."
        );
      } finally {
        setLoading(false);
      }
    },
    [page, search]
  );

  // ======================================
  // SEARCH DEBOUNCE
  // ======================================

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMedia(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  // ======================================
  // FILE VALIDATION
  // ======================================

  const validateFile = (file) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Only JPG, JPEG, PNG, WEBP and GIF images are allowed."
      );

      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");

      return false;
    }

    return true;
  };

  // ======================================
  // UPLOAD IMAGE
  // ======================================

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setNotice("");

    if (!validateFile(file)) {
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);

      await uploadMedia(file);

      setNotice("Image uploaded successfully.");

      setPage(1);

      await fetchMedia(1);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to upload image."
      );
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // ======================================
  // DELETE IMAGE
  // ======================================

  const handleDelete = async () => {
    if (!mediaToDelete) return;

    try {
      setDeleting(true);
      setError("");

      await deleteMedia(mediaToDelete._id);

      const remainingItems = media.filter(
        (item) => item._id !== mediaToDelete._id
      );

      setMedia(remainingItems);

      setPagination((previous) => ({
        ...previous,
        total: Math.max(0, previous.total - 1),
      }));

      if (selectedMedia?._id === mediaToDelete._id) {
        setSelectedMedia(null);
      }

      const deletedItemWasLastOnPage =
        remainingItems.length === 0 && page > 1;

      const nextPage = deletedItemWasLastOnPage
        ? page - 1
        : page;

      setMediaToDelete(null);

      setNotice("Image deleted successfully.");

      if (deletedItemWasLastOnPage) {
        await fetchMedia(nextPage);
      } else {
        await fetchMedia(page);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete image."
      );
    } finally {
      setDeleting(false);
    }
  };

  // ======================================
  // COPY IMAGE URL
  // ======================================

  const handleCopyURL = async (url) => {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);

      setNotice("Image URL copied successfully.");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy image URL.");
    }
  };

  // ======================================
  // PAGINATION
  // ======================================

  const handlePageChange = (newPage) => {
    if (
      newPage < 1 ||
      newPage > pagination.totalPages ||
      loading
    ) {
      return;
    }

    setPage(newPage);

    fetchMedia(newPage);
  };

  // ======================================
  // LOADING
  // ======================================

  if (loading && media.length === 0) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={35}
            className="mx-auto animate-spin text-[#0CA6B7]"
          />

          <p className="mt-3 text-sm text-[#536B89]">
            Loading media library...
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
            Media Library
          </h2>

          <p className="mt-2 text-sm text-[#536B89]">
            Upload and manage your website images.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={() => fetchMedia(page)}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />

            Refresh
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#098B9A] disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Upload size={18} />
            )}

            {uploading ? "Uploading..." : "Upload Image"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={handleUpload}
          />

        </div>

      </div>

      {/* Error Message */}

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0"
          />

          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            className="ml-auto"
            aria-label="Close error"
          >
            <X size={17} />
          </button>

        </div>
      )}

      {/* Success Message */}

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">

          {notice}

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>

        </div>
      )}

      {/* Upload Information */}

      <div className="rounded-2xl border border-dashed border-[#0CA6B7]/40 bg-[#E8F8F9] p-6">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0CA6B7]">
            <ImageIcon size={25} />
          </div>

          <div>
            <h3 className="font-bold text-[#111827]">
              Cloudinary Image Storage
            </h3>

            <p className="mt-1 text-sm text-[#536B89]">
              JPG, PNG, WEBP and GIF. Maximum file size: 5 MB.
            </p>
          </div>

        </div>

      </div>

      {/* Search */}

      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">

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
            placeholder="Search images by file name..."
            className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
          />

        </div>

        <p className="mt-3 text-xs text-[#8A9AAF]">
          Showing {media.length} of {pagination.total} images
        </p>

      </div>

      {/* Image Grid */}

      {loading && media.length > 0 && (
        <div className="flex items-center gap-2 text-sm text-[#536B89]">
          <Loader2 size={16} className="animate-spin" />
          Updating media...
        </div>
      )}

      {media.length > 0 ? (

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {media.map((item) => (

            <div
              key={item._id}
              className="group overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Image */}

              <button
                type="button"
                onClick={() => setSelectedMedia(item)}
                className="relative block h-48 w-full overflow-hidden bg-[#F7FAFC]"
              >

                <img
                  src={item.url}
                  alt={item.name || "Uploaded image"}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
                  <ImageIcon
                    size={28}
                    className="text-white opacity-0 transition group-hover:opacity-100"
                  />
                </div>

              </button>

              {/* Details */}

              <div className="p-4">

                <h3
                  className="truncate text-sm font-bold text-[#111827]"
                  title={item.name}
                >
                  {item.name}
                </h3>

                <p className="mt-2 text-xs text-[#8A9AAF]">
                  {formatSize(item.size)} · {formatDate(item.createdAt)}
                </p>

                <div className="mt-4 flex items-center justify-between">

                  <button
                    type="button"
                    onClick={() => handleCopyURL(item.url)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0CA6B7] hover:underline"
                  >
                    {copied ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}

                    {copied ? "Copied" : "Copy URL"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setMediaToDelete(item)}
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    title="Delete Image"
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="rounded-2xl border border-[#E5EAF0] bg-white py-20 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F8F9] text-[#0CA6B7]">
            <FolderOpen size={30} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#111827]">
            No images found
          </h3>

          <p className="mt-2 text-sm text-[#8A9AAF]">
            {search
              ? "Try another search keyword."
              : "Upload your first image to get started."}
          </p>

        </div>

      )}

      {/* Pagination */}

      {pagination.totalPages > 1 && (

        <div className="flex flex-col gap-4 rounded-xl border border-[#E5EAF0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-[#536B89]">
            Page {pagination.page} of {pagination.totalPages}
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              disabled={pagination.page <= 1 || loading}
              onClick={() => handlePageChange(page - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF0] px-4 py-2 text-sm font-medium text-[#536B89] hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <button
              type="button"
              disabled={
                pagination.page >= pagination.totalPages ||
                loading
              }
              onClick={() => handlePageChange(page + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF0] px-4 py-2 text-sm font-medium text-[#536B89] hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>

          </div>

        </div>

      )}

      {/* Image Preview Modal */}

      {selectedMedia && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4"
          onClick={() => setSelectedMedia(null)}
        >

          <div
            className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="flex items-center justify-between border-b border-[#E5EAF0] p-5">

              <div>
                <h3 className="font-bold text-[#111827]">
                  Image Preview
                </h3>

                <p className="mt-1 text-xs text-[#8A9AAF]">
                  {selectedMedia.name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMedia(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>

            </div>

            <div className="flex max-h-[65vh] items-center justify-center bg-[#F7FAFC] p-4">

              <img
                src={selectedMedia.url}
                alt={selectedMedia.name}
                className="max-h-[60vh] max-w-full object-contain"
              />

            </div>

            <div className="space-y-4 p-5">

              <div className="grid grid-cols-2 gap-4 text-sm">

                <div>
                  <p className="text-xs text-[#8A9AAF]">
                    File Size
                  </p>

                  <p className="mt-1 font-semibold text-[#111827]">
                    {formatSize(selectedMedia.size)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#8A9AAF]">
                    Format
                  </p>

                  <p className="mt-1 font-semibold uppercase text-[#111827]">
                    {selectedMedia.format || "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#8A9AAF]">
                    Dimensions
                  </p>

                  <p className="mt-1 font-semibold text-[#111827]">
                    {selectedMedia.width || "—"} × {selectedMedia.height || "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#8A9AAF]">
                    Uploaded
                  </p>

                  <p className="mt-1 font-semibold text-[#111827]">
                    {formatDate(selectedMedia.createdAt)}
                  </p>
                </div>

              </div>

              <div className="flex flex-wrap justify-end gap-3">

                <button
                  type="button"
                  onClick={() => handleCopyURL(selectedMedia.url)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm font-semibold text-[#536B89]"
                >
                  {copied ? (
                    <Check size={17} />
                  ) : (
                    <Copy size={17} />
                  )}

                  {copied ? "Copied" : "Copy Image URL"}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  className="rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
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
        isOpen={Boolean(mediaToDelete)}
        title="Delete Image?"
        message={`Are you sure you want to delete "${mediaToDelete?.name}"? This will also remove it from Cloudinary.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => {
          if (!deleting) {
            setMediaToDelete(null);
          }
        }}
      />

    </div>
  );
};

export default MediaLibrary;