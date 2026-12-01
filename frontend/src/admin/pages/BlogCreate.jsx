import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  Send,
  FileText,
  Image as ImageIcon,
  Eye,
} from "lucide-react";

import BlogStatusBadge from "../components/BlogStatusBadge";

const STORAGE_KEY = "trakko_admin_blogs";

const categories = [
  "HR Management",
  "Attendance",
  "Payroll",
  "Workforce Management",
  "Employee Management",
];

const emptyForm = {
  title: "",
  slug: "",
  category: "",
  author: "Admin",
  image: "",
  excerpt: "",
  content: "",
  seoTitle: "",
  seoDescription: "",
  status: "Draft",
};

const BlogCreate = ({ initialBlog }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialBlog) {
      setFormData({
        ...emptyForm,
        ...initialBlog,
      });
    }
  }, [initialBlog]);

  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "title" && !isEditing
        ? { slug: generateSlug(value) }
        : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Blog title is required.";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Blog slug is required.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = "Short description is required.";
    }

    if (!formData.content.trim()) {
      newErrors.content = "Blog content is required.";
    }

    const savedBlogs = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const duplicateSlug = savedBlogs.some(
      (blog) =>
        blog.slug === formData.slug &&
        String(blog.id) !== String(id)
    );

    if (duplicateSlug) {
      newErrors.slug = "This blog URL already exists.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (status) => {
    if (!validateForm()) return;

    setSaving(true);

    const savedBlogs = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const blogData = {
      ...formData,
      id: isEditing ? Number(id) : Date.now(),
      status,
      date: new Date().toISOString().split("T")[0],
    };

    let updatedBlogs;

    if (isEditing) {
      updatedBlogs = savedBlogs.map((blog) =>
        String(blog.id) === String(id)
          ? blogData
          : blog
      );
    } else {
      updatedBlogs = [blogData, ...savedBlogs];
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedBlogs)
    );

    setTimeout(() => {
      setSaving(false);
      navigate("/admin/blogs");
    }, 300);
  };

  const FieldError = ({ message }) => {
    if (!message) return null;

    return (
      <p className="mt-2 text-xs text-red-500">
        {message}
      </p>
    );
  };

  return (
    <div className="space-y-7">

      {/* Header */}
      <div>

        <button
          type="button"
          onClick={() => navigate("/admin/blogs")}
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0CA6B7] hover:underline"
        >
          <ArrowLeft size={17} />
          Back to Blogs
        </button>

        <h2 className="text-2xl font-extrabold text-[#111827]">
          {isEditing ? "Edit Blog" : "Create New Blog"}
        </h2>

        <p className="mt-2 text-sm text-[#536B89]">
          {isEditing
            ? "Update your existing blog article."
            : "Create and publish a new website article."}
        </p>

      </div>

      {/* Demo Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-xs font-medium text-amber-800">
          Preview Mode: Blog data is stored in browser localStorage.
          MongoDB integration will be added separately.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 xl:grid-cols-3">

        {/* Main Form */}
        <div className="space-y-6 xl:col-span-2">

          {/* Blog Information */}
          <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F8F9] text-[#0CA6B7]">
                <FileText size={20} />
              </div>

              <div>
                <h3 className="font-bold text-[#111827]">
                  Blog Information
                </h3>

                <p className="text-xs text-[#8A9AAF]">
                  Enter your article details
                </p>
              </div>

            </div>

            <div className="space-y-5">

              {/* Title */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Blog Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter blog title"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />

                <FieldError message={errors.title} />
              </div>

              {/* Slug */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  URL Slug *
                </label>

                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="blog-url-slug"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />

                <FieldError message={errors.slug} />
              </div>

              {/* Category and Author */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#111827]">
                    Category *
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                  >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}

                  </select>

                  <FieldError message={errors.category} />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#111827]">
                    Author
                  </label>

                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Author name"
                    className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                  />
                </div>

              </div>

              {/* Image */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Featured Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />

                {formData.image && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[#E5EAF0]">

                    <img
                      src={formData.image}
                      alt="Blog featured image preview"
                      className="max-h-64 w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                  </div>
                )}

              </div>

              {/* Excerpt */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Short Description *
                </label>

                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Write a short description..."
                  className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />

                <FieldError message={errors.excerpt} />
              </div>

              {/* Content */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Full Blog Content *
                </label>

                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  rows={14}
                  placeholder="Write your complete blog article here..."
                  className="w-full resize-y rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm leading-7 outline-none focus:border-[#0CA6B7]"
                />

                <FieldError message={errors.content} />

                <p className="mt-2 text-xs text-[#8A9AAF]">
                  Plain text editor for now. Rich text editor will be added later.
                </p>
              </div>

            </div>

          </section>

          {/* SEO Settings */}
          <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Eye size={20} />
              </div>

              <h3 className="font-bold text-[#111827]">
                SEO Settings
              </h3>

            </div>

            <div className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  SEO Title
                </label>

                <input
                  type="text"
                  name="seoTitle"
                  value={formData.seoTitle}
                  onChange={handleChange}
                  placeholder="Enter SEO title"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  SEO Description
                </label>

                <textarea
                  name="seoDescription"
                  value={formData.seoDescription}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Enter meta description"
                  className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />
              </div>

            </div>

          </section>

        </div>

        {/* Sidebar */}
        <div className="space-y-6">

          {/* Publishing */}
          <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <h3 className="mb-5 font-bold text-[#111827]">
              Publishing
            </h3>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                Current Status
              </label>

              <BlogStatusBadge status={formData.status} />
            </div>

            <div className="space-y-3">

              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave("Draft")}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
              >
                <Save size={17} />
                Save as Draft
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave("Published")}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A] disabled:opacity-50"
              >
                <Send size={17} />
                {saving
                  ? "Saving..."
                  : isEditing
                    ? "Update Blog"
                    : "Publish Blog"}
              </button>

            </div>

          </section>

          {/* Image Information */}
          <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">

            <div className="mb-4 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <ImageIcon size={20} />
              </div>

              <h3 className="font-bold text-[#111827]">
                Featured Image
              </h3>

            </div>

            <p className="text-sm leading-6 text-[#536B89]">
              Add a relevant image for your blog. Cloudinary upload
              integration will be added with the backend.
            </p>

          </section>

        </div>

      </div>

    </div>
  );
};

export default BlogCreate;