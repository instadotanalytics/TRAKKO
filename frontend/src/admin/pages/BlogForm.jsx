import { useEffect, useState } from "react";

import {
  ArrowLeft,
  Save,
  Send,
  ImagePlus,
  X,
  Loader2,
  Upload,
  ExternalLink,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  createBlog,
  getAdminBlogById,
  updateBlog,
  uploadBlogImage,
} from "../../services/blogService";

import { getCategories } from "../../services/categoryService";

import MediaPicker from "../components/MediaPicker";

// ======================================
// INITIAL FORM
// ======================================

const initialForm = {
  title: "",
  slug: "",
  externalUrl: "",
  excerpt: "",
  content: "",

  featuredImage: "",
  featuredImagePublicId: "",

  category: "",

  tags: [],
  seoKeywords: [],

  seoTitle: "",
  seoDescription: "",

  status: "draft",
  isFeatured: false,
};

// ======================================
// SLUG GENERATOR
// ======================================

const generateSlug = (value = "") => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

// ======================================
// REUSABLE INPUT STYLE
// ======================================

const inputClass =
  "w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#0CA6B7] focus:ring-2 focus:ring-[#0CA6B7]/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-[#111827]";

// ======================================
// BLOG FORM
// ======================================

const BlogForm = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const isEditMode = Boolean(id);

  const [form, setForm] = useState(initialForm);

  const [categories, setCategories] = useState([]);

  const [tagInput, setTagInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");

  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ======================================
  // LOAD CATEGORIES
  // ======================================

  const fetchCategories = async () => {
    try {
      const result = await getCategories();

      const activeCategories = Array.isArray(result)
        ? result.filter((category) => category.isActive !== false)
        : [];

      setCategories(activeCategories);
    } catch (err) {
      console.error("Category loading error:", err);
      setCategories([]);
    }
  };

  // ======================================
  // LOAD BLOG FOR EDIT
  // ======================================

  const fetchBlog = async () => {
    if (!id) return;

    try {
      setLoading(true);
      setError("");

      const blog = await getAdminBlogById(id);

      setForm({
        title: blog.title || "",
        slug: blog.slug || "",
        externalUrl: blog.externalUrl || "",

        excerpt: blog.excerpt || "",
        content: blog.content || "",

        featuredImage: blog.featuredImage || "",
        featuredImagePublicId: blog.featuredImagePublicId || "",

        category: blog.category?._id || blog.category || "",

        tags: Array.isArray(blog.tags) ? blog.tags : [],

        seoKeywords: Array.isArray(blog.seoKeywords)
          ? blog.seoKeywords
          : [],

        seoTitle: blog.seoTitle || "",
        seoDescription: blog.seoDescription || "",

        status: blog.status || "draft",

        isFeatured: Boolean(blog.isFeatured),
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load blog details."
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // INITIAL DATA
  // ======================================

  useEffect(() => {
    fetchCategories();
    fetchBlog();
  }, [id]);

  // ======================================
  // FORM INPUT HANDLER
  // ======================================

  const handleChange = (event) => {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ======================================
  // TITLE CHANGE
  // ======================================

  const handleTitleChange = (event) => {
    const title = event.target.value;

    setForm((previous) => ({
      ...previous,
      title,

      // Auto-generate slug only when it is empty
      // or still matches the previous title.
      slug:
        !previous.slug ||
        previous.slug === generateSlug(previous.title)
          ? generateSlug(title)
          : previous.slug,
    }));
  };

  // ======================================
  // TAG HANDLER
  // ======================================

  const addTag = () => {
    const tag = tagInput.trim();

    if (!tag) return;

    const alreadyExists = form.tags.some(
      (item) => item.toLowerCase() === tag.toLowerCase()
    );

    if (alreadyExists) {
      setTagInput("");
      return;
    }

    setForm((previous) => ({
      ...previous,
      tags: [...previous.tags, tag],
    }));

    setTagInput("");
  };

  const removeTag = (tagToRemove) => {
    setForm((previous) => ({
      ...previous,
      tags: previous.tags.filter(
        (tag) => tag !== tagToRemove
      ),
    }));
  };

  // ======================================
  // SEO KEYWORD HANDLER
  // ======================================

  const addKeyword = () => {
    const keyword = keywordInput.trim();

    if (!keyword) return;

    const alreadyExists = form.seoKeywords.some(
      (item) => item.toLowerCase() === keyword.toLowerCase()
    );

    if (alreadyExists) {
      setKeywordInput("");
      return;
    }

    setForm((previous) => ({
      ...previous,
      seoKeywords: [...previous.seoKeywords, keyword],
    }));

    setKeywordInput("");
  };

  const removeKeyword = (keywordToRemove) => {
    setForm((previous) => ({
      ...previous,
      seoKeywords: previous.seoKeywords.filter(
        (keyword) => keyword !== keywordToRemove
      ),
    }));
  };

  // ======================================
  // IMAGE UPLOAD
  // ======================================

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, WEBP or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    try {
      setImageUploading(true);
      setError("");

      const result = await uploadBlogImage(file);

      setForm((previous) => ({
        ...previous,
        featuredImage: result.url,
        featuredImagePublicId: result.publicId,
      }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to upload image."
      );
    } finally {
      setImageUploading(false);
      event.target.value = "";
    }
  };

  // ======================================
  // FORM VALIDATION
  // ======================================

  const validateForm = () => {
    if (!form.title.trim()) {
      return "Please enter blog title.";
    }

    if (!form.slug.trim()) {
      return "Please enter blog URL slug.";
    }

    if (!form.excerpt.trim()) {
      return "Please enter blog excerpt.";
    }

    if (!form.content.trim()) {
      return "Please enter blog content.";
    }

    if (
      form.externalUrl.trim() &&
      !/^https?:\/\/.+/i.test(form.externalUrl.trim())
    ) {
      return "External URL must start with http:// or https://.";
    }

    if (form.seoTitle.length > 70) {
      return "SEO title must not exceed 70 characters.";
    }

    if (form.seoDescription.length > 170) {
      return "SEO description must not exceed 170 characters.";
    }

    return "";
  };

  // ======================================
  // SAVE BLOG
  // ======================================

  const handleSubmit = async (status) => {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,

        title: form.title.trim(),
        slug: generateSlug(form.slug),

        externalUrl: form.externalUrl.trim(),

        excerpt: form.excerpt.trim(),

        category: form.category || null,

        status,

        seoTitle: form.seoTitle.trim() || form.title.trim(),

        seoDescription:
          form.seoDescription.trim() || form.excerpt.trim(),

        tags: form.tags,
        seoKeywords: form.seoKeywords,
      };

      if (isEditMode) {
        await updateBlog(id, payload);
      } else {
        await createBlog(payload);
      }

      setSuccess(
        status === "published"
          ? "Blog published successfully."
          : "Blog saved as draft successfully."
      );

      setTimeout(() => {
        navigate("/admin/blogs");
      }, 800);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save blog."
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================
  // SLUG PREVIEW
  // ======================================

  const slugPreview = generateSlug(form.slug || form.title);

  // ======================================
  // LOADING SCREEN
  // ======================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <Loader2
          size={35}
          className="animate-spin text-[#0CA6B7]"
        />
      </div>
    );
  }

  // ======================================
  // MAIN FORM
  // ======================================

  return (
    <div className="space-y-7">

      {/* HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => navigate("/admin/blogs")}
            className="rounded-xl border border-[#E5EAF0] p-3 text-[#536B89] hover:bg-gray-50"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-2xl font-extrabold text-[#111827]">
              {isEditMode ? "Edit Blog" : "Create New Blog"}
            </h1>

            <p className="mt-1 text-sm text-[#536B89]">
              Manage your blog content and SEO settings.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/blogs")}
          className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50"
        >
          Cancel
        </button>

      </div>

      {/* ALERTS */}

      {error && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
          >
            <X size={17} />
          </button>
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-7 xl:grid-cols-3">

        {/* ================================== */}
        {/* MAIN CONTENT */}
        {/* ================================== */}

        <div className="space-y-6 xl:col-span-2">

          {/* BLOG INFORMATION */}

          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="text-lg font-bold text-[#111827]">
              Blog Information
            </h2>

            {/* TITLE */}

            <div>
              <label className={labelClass}>
                Blog Title *
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleTitleChange}
                placeholder="Enter your blog title"
                maxLength={200}
                className={inputClass}
              />
            </div>

            {/* INTERNAL SLUG */}

            <div>
              <label className={labelClass}>
                Internal Blog URL / Slug *
              </label>

              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="your-blog-url"
                className={inputClass}
              />

              <div className="mt-2 rounded-lg bg-[#F7FAFC] p-3 text-sm text-[#536B89]">
                <span className="font-semibold text-[#111827]">
                  Website URL:
                </span>{" "}
                /blogs/{slugPreview || "your-blog-url"}
              </div>

              <p className="mt-1 text-xs text-[#8A9AAF]">
                This slug will be used for your internal blog page.
              </p>
            </div>

            {/* EXTERNAL URL */}

            <div>
              <label className={labelClass}>
                External URL
              </label>

              <div className="relative">
                <ExternalLink
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
                />

                <input
                  name="externalUrl"
                  type="url"
                  value={form.externalUrl}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className={`${inputClass} pl-11`}
                />
              </div>

              <p className="mt-1 text-xs text-[#8A9AAF]">
                Optional external article or reference URL.
              </p>
            </div>

            {/* EXCERPT */}

            <div>
              <label className={labelClass}>
                Blog Excerpt *
              </label>

              <textarea
                name="excerpt"
                value={form.excerpt}
                onChange={handleChange}
                rows={3}
                maxLength={500}
                placeholder="Write a short description of your blog..."
                className={`${inputClass} resize-none`}
              />

              <p className="mt-1 text-right text-xs text-[#8A9AAF]">
                {form.excerpt.length}/500
              </p>
            </div>

            {/* CONTENT */}

            <div>
              <label className={labelClass}>
                Blog Content *
              </label>

              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                rows={18}
                placeholder="Write your complete blog content here..."
                className={`${inputClass} leading-7`}
              />

              <p className="mt-2 text-xs text-[#8A9AAF]">
                You can enter formatted HTML content. Sanitize HTML
                before rendering it on the public website.
              </p>
            </div>

          </section>

          {/* ================================== */}
          {/* FEATURED IMAGE */}
          {/* ================================== */}

          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                Featured Image
              </h2>

              <p className="mt-1 text-sm text-[#536B89]">
                Upload an image or select one from your media library.
              </p>
            </div>

            {form.featuredImage ? (

              <div className="relative max-w-lg overflow-hidden rounded-xl border border-[#E5EAF0]">

                <img
                  src={form.featuredImage}
                  alt={form.title || "Blog featured image"}
                  className="h-64 w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() =>
                    setForm((previous) => ({
                      ...previous,
                      featuredImage: "",
                      featuredImagePublicId: "",
                    }))
                  }
                  className="absolute right-3 top-3 rounded-lg bg-white p-2 text-red-500 shadow"
                  aria-label="Remove featured image"
                >
                  <X size={18} />
                </button>

              </div>

            ) : (

              <div className="flex min-h-48 max-w-lg flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#7DD8DC] bg-[#F7FAFC] p-6 text-center">

                <ImagePlus
                  size={35}
                  className="text-[#0CA6B7]"
                />

                <p className="mt-3 text-sm font-semibold text-[#536B89]">
                  No featured image selected
                </p>

              </div>

            )}

            <div className="flex flex-wrap gap-3">

              <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#0CA6B7] px-4 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]">

                {imageUploading ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Upload size={17} />
                )}

                {imageUploading ? "Uploading..." : "Upload Image"}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageUpload}
                  disabled={imageUploading}
                  className="hidden"
                />

              </label>

              <button
                type="button"
                onClick={() => setMediaPickerOpen(true)}
                disabled={imageUploading}
                className="flex items-center gap-2 rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
              >
                <ImagePlus size={17} />
                Media Library
              </button>

            </div>

            <p className="text-xs text-[#8A9AAF]">
              Supported formats: JPG, PNG, WEBP and GIF. Maximum size: 5MB.
            </p>

          </section>

          {/* ================================== */}
          {/* SEO SETTINGS */}
          {/* ================================== */}

          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="text-lg font-bold text-[#111827]">
              SEO Settings
            </h2>

            {/* SEO TITLE */}

            <div>
              <label className={labelClass}>
                SEO Title
              </label>

              <input
                name="seoTitle"
                value={form.seoTitle}
                onChange={handleChange}
                maxLength={70}
                placeholder="SEO title"
                className={inputClass}
              />

              <p className="mt-1 text-right text-xs text-[#8A9AAF]">
                {form.seoTitle.length}/70
              </p>
            </div>

            {/* SEO DESCRIPTION */}

            <div>
              <label className={labelClass}>
                SEO Meta Description
              </label>

              <textarea
                name="seoDescription"
                value={form.seoDescription}
                onChange={handleChange}
                maxLength={170}
                rows={3}
                placeholder="Write SEO meta description..."
                className={`${inputClass} resize-none`}
              />

              <p className="mt-1 text-right text-xs text-[#8A9AAF]">
                {form.seoDescription.length}/170
              </p>
            </div>

            {/* SEO KEYWORDS */}

            <div>
              <label className={labelClass}>
                SEO Keywords
              </label>

              <div className="flex gap-2">

                <input
                  value={keywordInput}
                  onChange={(event) =>
                    setKeywordInput(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addKeyword();
                    }
                  }}
                  placeholder="Add SEO keyword..."
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={addKeyword}
                  className="rounded-xl bg-[#0CA6B7] px-5 text-sm font-semibold text-white"
                >
                  Add
                </button>

              </div>

              <div className="mt-3 flex flex-wrap gap-2">

                {form.seoKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E8F8F9] px-3 py-2 text-xs font-semibold text-[#0CA6B7]"
                  >
                    {keyword}

                    <button
                      type="button"
                      onClick={() => removeKeyword(keyword)}
                      aria-label={`Remove ${keyword}`}
                    >
                      <X size={13} />
                    </button>
                  </span>
                ))}

              </div>
            </div>

          </section>

        </div>

        {/* ================================== */}
        {/* SIDEBAR */}
        {/* ================================== */}

        <div className="space-y-6">

          {/* PUBLISH SETTINGS */}

          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="font-bold text-[#111827]">
              Publish Settings
            </h2>

            <div>
              <label className={labelClass}>
                Blog Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                name="isFeatured"
                checked={form.isFeatured}
                onChange={handleChange}
                className="h-4 w-4 accent-[#0CA6B7]"
              />

              <span className="text-sm font-medium text-[#536B89]">
                Mark as Featured Blog
              </span>
            </label>

            <div className="space-y-3 border-t border-[#E5EAF0] pt-5">

              <button
                type="button"
                disabled={saving || imageUploading}
                onClick={() => handleSubmit("draft")}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                Save Draft
              </button>

              <button
                type="button"
                disabled={saving || imageUploading}
                onClick={() => handleSubmit("published")}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-4 py-3 text-sm font-semibold text-white hover:bg-[#098B9A] disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Send size={17} />
                )}

                Publish Blog
              </button>

            </div>

          </section>

          {/* CATEGORY */}

          <section className="space-y-4 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="font-bold text-[#111827]">
              Blog Category
            </h2>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">
                Select Category
              </option>

              {categories.map((category) => (
                <option
                  key={category._id}
                  value={category._id}
                >
                  {category.name}
                </option>
              ))}

            </select>

            {categories.length === 0 && (
              <p className="text-xs text-orange-600">
                No active categories found. Create a category first.
              </p>
            )}

          </section>

          {/* BLOG TAGS */}

          <section className="space-y-4 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="font-bold text-[#111827]">
              Blog Tags
            </h2>

            <div className="flex gap-2">

              <input
                value={tagInput}
                onChange={(event) =>
                  setTagInput(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Add tag..."
                className={`${inputClass} min-w-0`}
              />

              <button
                type="button"
                onClick={addTag}
                className="rounded-xl bg-[#0CA6B7] px-4 text-sm font-semibold text-white"
              >
                Add
              </button>

            </div>

            <div className="flex flex-wrap gap-2">

              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8F8F9] px-3 py-2 text-xs font-semibold text-[#0CA6B7]"
                >
                  {tag}

                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    aria-label={`Remove ${tag}`}
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}

            </div>

          </section>

        </div>

      </div>

      {/* ================================== */}
      {/* MEDIA PICKER */}
      {/* ================================== */}

      <MediaPicker
        isOpen={mediaPickerOpen}
        onClose={() => setMediaPickerOpen(false)}
        selectedUrl={form.featuredImage}
        onSelect={(image) => {
          setForm((previous) => ({
            ...previous,
            featuredImage: image.url,
            featuredImagePublicId: image.publicId,
          }));

          setMediaPickerOpen(false);
        }}
      />

    </div>
  );
};

export default BlogForm;