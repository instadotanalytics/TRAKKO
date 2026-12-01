import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Users,
  Download,
  X,
} from "lucide-react";

import AdminTable from "../components/AdminTable";
import AdminStatsCard from "../components/AdminStatsCard";
import Badge from "../../components/common/Badge";
import ConfirmModal from "../../components/common/ConfirmModal";
import InputField from "../../components/common/InputField";
import SelectField from "../../components/common/SelectField";

const initialEmployees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    department: "Engineering",
    designation: "Software Developer",
    joiningDate: "2025-01-15",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@example.com",
    phone: "+91 9876543211",
    department: "Human Resources",
    designation: "HR Manager",
    joiningDate: "2024-08-10",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@example.com",
    phone: "+91 9876543212",
    department: "Sales",
    designation: "Sales Executive",
    joiningDate: "2025-03-20",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    email: "sneha@example.com",
    phone: "+91 9876543213",
    department: "Marketing",
    designation: "Marketing Specialist",
    joiningDate: "2024-11-05",
    status: "Active",
  },
  {
    id: 5,
    name: "Vikas Jain",
    email: "vikas@example.com",
    phone: "+91 9876543214",
    department: "Operations",
    designation: "Operations Manager",
    joiningDate: "2025-02-12",
    status: "On Leave",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
  status: "Active",
};

const departmentOptions = [
  { label: "Engineering", value: "Engineering" },
  { label: "Human Resources", value: "Human Resources" },
  { label: "Sales", value: "Sales" },
  { label: "Marketing", value: "Marketing" },
  { label: "Operations", value: "Operations" },
  { label: "Finance", value: "Finance" },
];

const statusOptions = [
  { label: "Active", value: "Active" },
  { label: "Inactive", value: "Inactive" },
  { label: "On Leave", value: "On Leave" },
];

const Employees = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewEmployee, setViewEmployee] = useState(null);
  const [deleteEmployee, setDeleteEmployee] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        employee.name.toLowerCase().includes(searchText) ||
        employee.email.toLowerCase().includes(searchText) ||
        employee.designation.toLowerCase().includes(searchText);

      const matchesDepartment =
        !departmentFilter ||
        employee.department === departmentFilter;

      const matchesStatus =
        !statusFilter ||
        employee.status === statusFilter;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus
      );
    });
  }, [employees, search, departmentFilter, statusFilter]);

  const openAddModal = () => {
    setEditingEmployee(null);
    setFormData(emptyForm);
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      ...employee,
    });
    setFormError("");
    setModalOpen(true);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.department ||
      !formData.designation.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const duplicateEmail = employees.some(
      (employee) =>
        employee.email.toLowerCase() ===
          formData.email.toLowerCase() &&
        employee.id !== editingEmployee?.id
    );

    if (duplicateEmail) {
      setFormError("This email address already exists.");
      return;
    }

    if (editingEmployee) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...formData, id: employee.id }
            : employee
        )
      );
    } else {
      setEmployees((previous) => [
        {
          ...formData,
          id: Date.now(),
        },
        ...previous,
      ]);
    }

    setModalOpen(false);
    setFormData(emptyForm);
    setEditingEmployee(null);
  };

  const handleDelete = () => {
    if (!deleteEmployee) return;

    setEmployees((previous) =>
      previous.filter(
        (employee) => employee.id !== deleteEmployee.id
      )
    );

    setDeleteEmployee(null);
  };

  const exportEmployees = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Department",
      "Designation",
      "Joining Date",
      "Status",
    ];

    const rows = filteredEmployees.map((employee) => [
      employee.name,
      employee.email,
      employee.phone,
      employee.department,
      employee.designation,
      employee.joiningDate,
      employee.status,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "trakko-employees.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const statusVariant = (status) => {
    if (status === "Active") return "success";
    if (status === "Inactive") return "danger";
    return "warning";
  };

  const columns = [
    {
      key: "name",
      label: "Employee",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F8F9] font-bold text-[#0CA6B7]">
            {row.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="font-semibold text-[#111827]">
              {row.name}
            </p>
            <p className="mt-1 text-xs text-[#8A9AAF]">
              {row.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "department",
      label: "Department",
    },
    {
      key: "designation",
      label: "Designation",
    },
    {
      key: "joiningDate",
      label: "Joining Date",
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <Badge variant={statusVariant(row.status)}>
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
          Preview Mode: Employee records are illustrative demo data.
          Changes are temporary and are not saved to MongoDB.
        </p>
      </div>

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-2xl font-extrabold text-[#111827]">
            Employee Management
          </h2>

          <p className="mt-2 text-sm text-[#536B89]">
            View and manage employee information.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={exportEmployees}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-semibold text-[#536B89] hover:bg-gray-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
          >
            <Plus size={18} />
            Add Employee
          </button>

        </div>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        <AdminStatsCard
          title="Total Employees"
          value={employees.length}
          icon={Users}
          description="Current preview records"
        />

        <AdminStatsCard
          title="Active Employees"
          value={employees.filter((e) => e.status === "Active").length}
          icon={Users}
          description="Current preview records"
        />

        <AdminStatsCard
          title="Inactive Employees"
          value={employees.filter((e) => e.status === "Inactive").length}
          icon={Users}
          description="Current preview records"
        />

      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search employees..."
              className="w-full rounded-xl border border-[#E5EAF0] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(event) =>
              setDepartmentFilter(event.target.value)
            }
            className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
          >
            <option value="">All Departments</option>

            {departmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className="w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm outline-none focus:border-[#0CA6B7]"
          >
            <option value="">All Statuses</option>

            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

        </div>

        <div className="mt-4 flex items-center justify-between gap-3">

          <p className="text-xs text-[#8A9AAF]">
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>

          <button
            onClick={() => {
              setSearch("");
              setDepartmentFilter("");
              setStatusFilter("");
            }}
            className="text-xs font-semibold text-[#0CA6B7] hover:underline"
          >
            Clear Filters
          </button>

        </div>

      </div>

      {/* Employee Table */}
      <section>

        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#111827]">
            All Employees
          </h3>
        </div>

        <AdminTable
          columns={columns}
          data={filteredEmployees}
          rowKey="id"
          emptyMessage="No employees found."
          renderActions={(employee) => (
            <div className="flex items-center gap-1">

              <button
                onClick={() => setViewEmployee(employee)}
                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                title="View Employee"
              >
                <Eye size={17} />
              </button>

              <button
                onClick={() => openEditModal(employee)}
                className="rounded-lg p-2 text-[#0CA6B7] hover:bg-[#E8F8F9]"
                title="Edit Employee"
              >
                <Pencil size={17} />
              </button>

              <button
                onClick={() => setDeleteEmployee(employee)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                title="Delete Employee"
              >
                <Trash2 size={17} />
              </button>

            </div>
          )}
        />

      </section>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">

          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">

              <div>
                <h3 className="text-xl font-bold text-[#111827]">
                  {editingEmployee ? "Edit Employee" : "Add Employee"}
                </h3>

                <p className="mt-1 text-xs text-[#8A9AAF]">
                  Enter employee information below.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <InputField
                  label="Full Name"
                  name="name"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />

                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />

                <InputField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleFormChange}
                />

                <SelectField
                  label="Department"
                  name="department"
                  value={formData.department}
                  onChange={handleFormChange}
                  options={departmentOptions}
                  required
                />

                <InputField
                  label="Designation"
                  name="designation"
                  placeholder="Enter designation"
                  value={formData.designation}
                  onChange={handleFormChange}
                  required
                />

                <InputField
                  label="Joining Date"
                  name="joiningDate"
                  type="date"
                  value={formData.joiningDate}
                  onChange={handleFormChange}
                />

                <SelectField
                  label="Employment Status"
                  name="status"
                  value={formData.status}
                  onChange={handleFormChange}
                  options={statusOptions}
                  required
                />

              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-[#E5EAF0] pt-5">

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#536B89]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white hover:bg-[#098B9A]"
                >
                  {editingEmployee ? "Save Changes" : "Add Employee"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* Employee Details Modal */}
      {viewEmployee && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">

              <h3 className="text-xl font-bold text-[#111827]">
                Employee Details
              </h3>

              <button
                onClick={() => setViewEmployee(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={21} />
              </button>

            </div>

            <div className="mb-6 flex flex-col items-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F8F9] text-2xl font-bold text-[#0CA6B7]">
                {viewEmployee.name.charAt(0)}
              </div>

              <h4 className="mt-3 text-lg font-bold text-[#111827]">
                {viewEmployee.name}
              </h4>

              <p className="text-sm text-[#8A9AAF]">
                {viewEmployee.designation}
              </p>

            </div>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between gap-3">
                <span className="text-[#8A9AAF]">Email</span>
                <span className="text-right font-medium text-[#111827]">
                  {viewEmployee.email}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#8A9AAF]">Phone</span>
                <span className="font-medium text-[#111827]">
                  {viewEmployee.phone || "-"}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#8A9AAF]">Department</span>
                <span className="font-medium text-[#111827]">
                  {viewEmployee.department}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#8A9AAF]">Joining Date</span>
                <span className="font-medium text-[#111827]">
                  {viewEmployee.joiningDate || "-"}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-[#8A9AAF]">Status</span>
                <Badge variant={statusVariant(viewEmployee.status)}>
                  {viewEmployee.status}
                </Badge>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteEmployee)}
        title="Delete Employee?"
        message={`Are you sure you want to delete ${deleteEmployee?.name}? This will remove the record from the current preview.`}
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteEmployee(null)}
      />

    </div>
  );
};

export default Employees;