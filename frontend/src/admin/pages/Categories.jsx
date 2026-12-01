import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  FolderOpen,
  CheckCircle,
  FileText,
} from "lucide-react";

import AdminStatsCard from "../components/AdminStatsCard";
import AdminTable from "../components/AdminTable";
import Badge from "../../components/common/Badge";
import ConfirmModal from "../../components/common/ConfirmModal";

const initialCategories = [
  {
    id: 1,
    name: "HR Management",
    slug: "hr-management",
    description: "Articles related to human resource management.",
    status: "Active",
    blogs: 8,
  },
  {
    id: 2,
    name: "Attendance",
    slug: "attendance",
    description: "Attendance tracking and workforce time management.",
    status: "Active",
    blogs: 5,
  },
  {
    id: 3,
    name: "Payroll",
    slug: "payroll",
    description: "Payroll processing, salary and compliance articles.",
    status: "Active",
    blogs: 6,
  },
  {
    id: 4,
    name: "Workforce Management",
    slug: "workforce-management",
    description: "Workforce planning and employee productivity.",
    status: "Active",
    blogs: 4,
  },
  {
    id: 5,
    name: "Employee Management",
    slug: "employee-management",
    description: "Employee lifecycle and people management.",
    status: "Inactive",
    blogs: 2,
  },
];

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  status: "Active",
};

const Categories = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteCategory, setDeleteCategory] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  const activeCount = categories.filter(
    (category) => category.status === "Active"
  ).length;

  const totalBlogs = categories.reduce(
    (total, category) => total + category.blogs,
    0
  );

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const searchText = search.toLowerCase();

      return (
        category.name.toLowerCase().includes(searchText) ||
        category.slug.toLowerCase().includes(searchText) ||
        category.description.toLowerCase().includes(searchText)
      );
    });
  }, [categories, search]);

  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const openAddModal = () => {
    setEditingCategory(null);
    setFormData(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description,
      status: category.status,
    });

    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData(emptyForm);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "name" && !editingCategory
        ? { slug: generateSlug(value) }
        : {}),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.slug.trim()) {
      setError("Category name and slug are required.");
      return;
    }

    const duplicateSlug = categories.some(
      (category) =>
        category.slug === formData.slug &&
        category.id !== editingCategory?.id
    );

    if (duplicateSlug) {
      setError("This category slug already exists.");
      return;
    }

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                ...formData,
              }
            : category
        )
      );
    } else {
      setCategories((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...formData,
          blogs: 0,
        },
      ]);
    }

    closeModal();
  };

  const handleDelete = () => {
    if (!deleteCategory) return;

    setCategories((previous) =>
      previous.filter(
        (category) => category.id !== deleteCategory.id
      )
    );

    setDeleteCategory(null);
  };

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
      key: "blogs",
      label: "Blogs",
      render: (row) => (
        <span className="font-semibold text-[#111827]">
          {row.blogs}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <Badge
          variant={
            row.status === "Active" ? "success" : "warning"
          }
        >
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-7">

      {/* Demo Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-xs font-medium text-amber-800">
          Preview Mode: Category records are illustrative demo data.
          Changes are temporary and are not saved to MongoDB.
        </p>
      </div>

      {/* Header */}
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

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <AdminStatsCard
          title="Total Categories"
          value={categories.length}
          icon={FolderOpen}
          description="Preview records"
        />

        <AdminStatsCard
          title="Active Categories"
          value={activeCount}
          icon={CheckCircle}
          description="Preview records"
        />

        <AdminStatsCard
          title="Blogs in Categories"
          value={totalBlogs}
          icon={FileText}
          description="Illustrative count"
        />

      </div>

      {/* Search */}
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

      {/* Table */}
      <section>

        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#111827]">
            All Categories
          </h3>
        </div>

        <AdminTable
          columns={columns}
          data={filteredCategories}
          rowKey="id"
          emptyMessage="No categories found."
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

      </section>

      {/* Add / Edit Modal */}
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
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Category Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter category name"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  URL Slug <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="category-url-slug"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />

                <p className="mt-2 text-xs text-[#8A9AAF]">
                  Example: hr-management
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write category description..."
                  className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
                />
              </div>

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

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
                >
                  {editingCategory ? "Update Category" : "Create Category"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteCategory)}
        title="Delete Category?"
        message={`Are you sure you want to delete "${deleteCategory?.name}"?`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteCategory(null)}
      />

    </div>
  );
};

export default Categories;