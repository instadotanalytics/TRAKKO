import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  FolderOpen,
  CheckCircle,
  FileText,
  RefreshCw,
} from "lucide-react";

import AdminStatsCard from "../components/AdminStatsCard";
import AdminTable from "../components/AdminTable";
import Badge from "../../components/common/Badge";
import ConfirmModal from "../../components/common/ConfirmModal";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory as deleteCategoryAPI,
} from "../../services/categoryService";

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  status: "Active",
};

const generateSlug = (value = "") => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
};

const Categories = () => {
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteCategory, setDeleteCategory] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  // FETCH CATEGORIES FROM DATABASE
  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setPageError("");

      const result = await getCategories();

      setCategories(Array.isArray(result) ? result : []);
    } catch (err) {
      setPageError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // REAL DATABASE STATS
  const activeCount = categories.filter(
    (category) => category.isActive
  ).length;

  const inactiveCount = categories.length - activeCount;

  // SEARCH
  const filteredCategories = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return categories.filter((category) => {
      return (
        category.name?.toLowerCase().includes(searchText) ||
        category.slug?.toLowerCase().includes(searchText) ||
        category.description?.toLowerCase().includes(searchText)
      );
    });
  }, [categories, search]);

  // ADD MODAL
  const openAddModal = () => {
    setEditingCategory(null);
    setFormData(emptyForm);
    setError("");
    setSuccessMessage("");
    setIsModalOpen(true);
  };

  // EDIT MODAL
  const openEditModal = (category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
      status: category.isActive ? "Active" : "Inactive",
    });

    setError("");
    setSuccessMessage("");
    setIsModalOpen(true);
  };

  // CLOSE MODAL
  const closeModal = () => {
    if (saving) return;

    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData(emptyForm);
    setError("");
  };

  // FORM CHANGE
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "name"
        ? { slug: generateSlug(value) }
        : {}),
    }));
  };

  // CREATE / UPDATE CATEGORY
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!formData.name.trim()) {
      setError("Category name is required.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      isActive: formData.status === "Active",
    };

    try {
      setSaving(true);

      if (editingCategory) {
        await updateCategory(editingCategory._id, payload);
        setSuccessMessage("Category updated successfully.");
      } else {
        await createCategory(payload);
        setSuccessMessage("Category created successfully.");
      }

      setIsModalOpen(false);
      setEditingCategory(null);
      setFormData(emptyForm);

      await fetchCategories();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // DELETE CATEGORY
  const handleDelete = async () => {
    if (!deleteCategory?._id) return;

    try {
      setDeleting(true);
      setPageError("");
      setSuccessMessage("");

      await deleteCategoryAPI(deleteCategory._id);

      setDeleteCategory(null);
      setSuccessMessage("Category deleted successfully.");

      await fetchCategories();
    } catch (err) {
      setPageError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  // TABLE COLUMNS
  const columns = [
    {
      key: "name",
      label: "Category",
      render: (row) => (
        <div>
          <p className="font-semibold text-[#111827]">
            {row.name}
          </p>

          <p className="mt-1 text-xs text-[#8A9AAF]">
            /{row.slug}
          </p>
        </div>
      ),
    },

    {
      key: "description",
      label: "Description",
      render: (row) => (
        <p className="max-w-xs text-sm text-[#536B89]">
          {row.description || "No description"}
        </p>
      ),
    },

    {
      key: "createdAt",
      label: "Created",
      render: (row) => (
        <span className="text-sm text-[#536B89]">
          {row.createdAt
            ? new Date(row.createdAt).toLocaleDateString("en-IN")
            : "—"}
        </span>
      ),
    },

    {
      key: "status",
      label: "Status",
      render: (row) => (
        <Badge variant={row.isActive ? "success" : "warning"}>
          {row.isActive ? "Active" : "Inactive"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-7">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-[#111827]">
            Categories Management
          </h2>

          <p className="mt-2 text-sm text-[#536B89]">
            Organize and manage your blog categories.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMessage}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {pageError && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-600">{pageError}</p>

          <button
            onClick={fetchCategories}
            className="shrink-0 text-sm font-semibold text-red-700"
          >
            Retry
          </button>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <AdminStatsCard
          title="Total Categories"
          value={loading ? "..." : categories.length}
          icon={FolderOpen}
          description="Total database records"
        />

        <AdminStatsCard
          title="Active Categories"
          value={loading ? "..." : activeCount}
          icon={CheckCircle}
          description="Currently active"
        />

        <AdminStatsCard
          title="Inactive Categories"
          value={loading ? "..." : inactiveCount}
          icon={FileText}
          description="Currently inactive"
        />
      </div>

      {/* SEARCH */}
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
          />
        </div>

        <p className="mt-4 text-xs text-[#8A9AAF]">
          Showing {filteredCategories.length} of {categories.length} categories
        </p>
      </div>

      {/* TABLE */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#111827]">
            All Categories
          </h3>

          <button
            onClick={fetchCategories}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm font-medium text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex min-h-60 items-center justify-center rounded-2xl border border-[#E5EAF0] bg-white">
            <div className="text-center">
              <RefreshCw
                size={28}
                className="mx-auto animate-spin text-[#0CA6B7]"
              />

              <p className="mt-3 text-sm text-[#536B89]">
                Loading categories...
              </p>
            </div>
          </div>
        ) : (
          <AdminTable
            columns={columns}
            data={filteredCategories}
            rowKey="_id"
            emptyMessage={
              search
                ? "No matching categories found."
                : "No categories found. Create your first category."
            }
            renderActions={(category) => (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(category)}
                  className="rounded-lg p-2 text-[#0CA6B7] hover:bg-[#E8F8F9]"
                  title="Edit Category"
                >
                  <Pencil size={17} />
                </button>

                <button
                  onClick={() => setDeleteCategory(category)}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  title="Delete Category"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            )}
          />
        )}
      </section>

      {/* ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#111827]">
                  {editingCategory ? "Edit Category" : "Add Category"}
                </h3>

                <p className="mt-1 text-sm text-[#536B89]">
                  Enter category information below.
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* CATEGORY NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Category Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                  placeholder="Enter category name"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />
              </div>

              {/* URL SLUG */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  URL Slug
                </label>

                <input
                  type="text"
                  value={generateSlug(formData.name)}
                  readOnly
                  placeholder="category-url-slug"
                  className="w-full cursor-not-allowed rounded-xl border border-[#E5EAF0] bg-gray-50 px-4 py-3 text-sm text-[#536B89] outline-none"
                />

                <p className="mt-2 text-xs text-[#8A9AAF]">
                  Slug is automatically generated from category name.
                </p>
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={500}
                  placeholder="Write category description..."
                  className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />
              </div>

              {/* STATUS */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* FORM ERROR */}
              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* BUTTONS */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingCategory
                      ? "Update Category"
                      : "Create Category"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      <ConfirmModal
        isOpen={Boolean(deleteCategory)}
        title="Delete Category?"
        message={`Are you sure you want to delete "${deleteCategory?.name}"? This action cannot be undone.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => {
          if (!deleting) setDeleteCategory(null);
        }}
      />

    </div>
  );
};

export default Categories;