import { useEffect, useState } from "react";

import {
  ArrowLeft,
  Save,
  Send,
  ImagePlus,
  X,
  Loader2,
  Search,
  Eye,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import axios from "axios";

import {
  createBlog,
  getAdminBlogById,
  updateBlog,
} from "../../services/blogService";

import MediaPicker from "../components/MediaPicker";

const API_URL = import.meta.env.VITE_API_URL;

const initialForm = {
  title: "",
  excerpt: "",
  content: "",
  featuredImage: "",
  featuredImagePublicId: "",
  category: "",
  tags: [],
  seoTitle: "",
  seoDescription: "",
  status: "draft",
  isFeatured: false,
};

const BlogForm = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const isEditMode = Boolean(id);

  const [form, setForm] = useState(initialForm);

  const [categories, setCategories] = useState([]);

  const [tagInput, setTagInput] = useState("");

  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ======================================
  // LOAD CATEGORIES
  // ======================================

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/categories`
      );

      const result = response.data.data;

      setCategories(
        Array.isArray(result)
          ? result
          : result?.categories || []
      );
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
        excerpt: blog.excerpt || "",
        content: blog.content || "",

        featuredImage: blog.featuredImage || "",

        featuredImagePublicId:
          blog.featuredImagePublicId || "",

        category:
          blog.category?._id || blog.category || "",

        tags: blog.tags || [],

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

  useEffect(() => {
    fetchCategories();
    fetchBlog();
  }, [id]);

  // ======================================
  // FORM INPUT HANDLER
  // ======================================

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ======================================
  // TAG HANDLER
  // ======================================

  const addTag = () => {
    const tag = tagInput.trim();

    if (!tag) return;

    if (
      form.tags.some(
        (item) => item.toLowerCase() === tag.toLowerCase()
      )
    ) {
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
  // FORM VALIDATION
  // ======================================

  const validateForm = () => {
    if (!form.title.trim()) {
      return "Please enter blog title.";
    }

    if (!form.excerpt.trim()) {
      return "Please enter blog excerpt.";
    }

    if (!form.content.trim()) {
      return "Please enter blog content.";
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
        status,
        category: form.category || null,
        seoTitle: form.seoTitle || form.title,
        seoDescription:
          form.seoDescription || form.excerpt,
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
      }, 700);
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

  const slugPreview = form.title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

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
          onClick={() => navigate("/admin/blogs")}
          className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89]"
        >
          Cancel
        </button>

      </div>

      {/* MESSAGES */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-7 xl:grid-cols-3">

        {/* MAIN CONTENT */}
        <div className="space-y-6 xl:col-span-2">

          {/* BASIC INFORMATION */}
          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="text-lg font-bold text-[#111827]">
              Blog Information
            </h2>

            {/* TITLE */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                Blog Title *
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter your blog title"
                maxLength={200}
                className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
              />
            </div>

            {/* SLUG PREVIEW */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                URL Slug Preview
              </label>

              <div className="rounded-xl bg-[#F7FAFC] px-4 py-3 text-sm text-[#536B89]">
                /blogs/{slugPreview || "your-blog-title"}
              </div>

              <p className="mt-1 text-xs text-[#8A9AAF]">
                Final unique slug will be generated by the backend.
              </p>
            </div>

            {/* EXCERPT */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                Blog Excerpt *
              </label>

              <textarea
                name="excerpt"
                value={form.excerpt}
                onChange={handleChange}
                rows={3}
                maxLength={500}
                placeholder="Write a short description of your blog..."
                className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
              />

              <p className="mt-1 text-right text-xs text-[#8A9AAF]">
                {form.excerpt.length}/500
              </p>
            </div>

            {/* CONTENT */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                Blog Content *
              </label>

              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                rows={18}
                placeholder="Write your complete blog content here. You can enter HTML content if needed."
                className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm leading-7 outline-none focus:border-[#0CA6B7]"
              />

              <p className="mt-2 text-xs text-[#8A9AAF]">
                Basic editor: HTML can be stored as content. Sanitize HTML before rendering it on the public website.
              </p>
            </div>

          </section>

          {/* FEATURED IMAGE */}
          <section className="space-y-4 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="text-lg font-bold text-[#111827]">
              Featured Image
            </h2>

            {form.featuredImage ? (

              <div className="relative max-w-lg overflow-hidden rounded-xl border border-[#E5EAF0]">

                <img
                  src={form.featuredImage}
                  alt="Blog featured image"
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
                >
                  <X size={18} />
                </button>

              </div>

            ) : (

              <button
                type="button"
                onClick={() => setMediaPickerOpen(true)}
                className="flex h-48 w-full max-w-lg flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#7DD8DC] bg-[#F7FAFC] text-[#0CA6B7] hover:bg-[#E8F8F9]"
              >
                <ImagePlus size={35} />

                <span className="mt-3 text-sm font-semibold">
                  Select Image from Media Library
                </span>

              </button>

            )}

            {form.featuredImage && (
              <button
                type="button"
                onClick={() => setMediaPickerOpen(true)}
                className="rounded-xl border border-[#E5EAF0] px-4 py-2 text-sm font-semibold text-[#536B89]"
              >
                Change Image
              </button>
            )}

          </section>

          {/* SEO SETTINGS */}
          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="text-lg font-bold text-[#111827]">
              SEO Settings
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                SEO Title
              </label>

              <input
                name="seoTitle"
                value={form.seoTitle}
                onChange={handleChange}
                maxLength={70}
                placeholder="SEO title"
                className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
              />

              <p className="mt-1 text-right text-xs text-[#8A9AAF]">
                {form.seoTitle.length}/70
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                SEO Meta Description
              </label>

              <textarea
                name="seoDescription"
                value={form.seoDescription}
                onChange={handleChange}
                maxLength={170}
                rows={3}
                placeholder="Write SEO meta description..."
                className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
              />

              <p className="mt-1 text-right text-xs text-[#8A9AAF]">
                {form.seoDescription.length}/170
              </p>
            </div>

          </section>

        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">

          {/* PUBLISH SETTINGS */}
          <section className="space-y-5 rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h2 className="font-bold text-[#111827]">
              Publish Settings
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                Blog Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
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
                disabled={saving}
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
                disabled={saving}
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
              className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
            >
              <option value="">Select Category</option>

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
                No categories found. Create a category first.
              </p>
            )}

          </section>

          {/* TAGS */}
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
                className="min-w-0 flex-1 rounded-xl border border-[#E5EAF0] px-3 py-3 text-sm outline-none focus:border-[#0CA6B7]"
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
                  >
                    <X size={13} />
                  </button>

                </span>
              ))}

            </div>

          </section>

        </div>

      </div>

      {/* MEDIA PICKER */}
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
        }}
      />

    </div>
  );
};

export default BlogForm;