import { useState } from "react";
import {
  Users,
  UserPlus,
  FolderOpen,
  Building2,
  BriefcaseBusiness,
  FileText,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const capabilities = [
  "Centralized employee database",
  "Employee profile management",
  "Department and designation management",
  "Employee document records",
  "Joining and employment information",
  "Employee information updates",
];

const departmentProfiles = [
  {
    code: "HR",
    department: "Human Resources",
    filterKey: "HR",
    role: "HR Specialist · Onboarding & Records",
    recordsCount: "32 Profiles",
    docs: "Documents Verified",
  },
  {
    code: "FN",
    department: "Finance & Accounts",
    filterKey: "Finance",
    role: "Payroll & Accounts · Salary Records",
    recordsCount: "24 Profiles",
    docs: "Documents Verified",
  },
  {
    code: "SL",
    department: "Sales & Field",
    filterKey: "Sales",
    role: "Field Operations · Multi-Location",
    recordsCount: "64 Profiles",
    docs: "Documents Verified",
  },
];

const deptFilters = ["All", "HR", "Finance", "Sales"];

const EmployeeManagement = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCode, setSelectedCode] = useState("HR");

  const visibleProfiles =
    activeFilter === "All"
      ? departmentProfiles
      : departmentProfiles.filter((item) => item.filterKey === activeFilter);

  const selectedProfile =
    visibleProfiles.find((item) => item.code === selectedCode) ||
    visibleProfiles[0];

  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Left Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              Employee Management
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Manage Your Employees
              <span className="block text-[#0CA6B7]">
                From One Central Place
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base sm:leading-8">
              Keep your employee information organized with a centralized
              employee management system. Manage profiles, departments,
              designations, documents and important employment records.
            </p>

            {/* 2-Column Capabilities with Comfortable Breathing Space */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-3.5">
              {capabilities.map((item) => (
                <div
                  key={item}
                  className="flex min-w-0 items-start gap-2.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-3.5 transition hover:border-[#BCE9EC] hover:bg-[#F4FCFD] sm:items-center sm:px-4"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0CA6B7] sm:mt-0 sm:h-[18px] sm:w-[18px]"
                  />
                  <span className="text-xs font-semibold leading-5 text-[#334155] sm:text-[13.5px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="/book-a-demo"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-7 py-4 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
            >
              Explore Employee Management
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Right Interactive Directory Workspace */}
          <div className="relative min-w-0 w-full">
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full bg-[#0CA6B7]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative w-full min-w-0 overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white p-5 shadow-2xl shadow-slate-200/70 sm:p-7">
              {/* Header + Department Filter */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                    <Users size={22} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-[#111827] sm:text-lg">
                      Employee Directory
                    </h3>
                    <p className="truncate text-xs text-[#8493A7]">
                      Illustrative dashboard preview
                    </p>
                  </div>
                </div>

                <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-1">
                  {deptFilters.map((dept) => {
                    const isActive = activeFilter === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setActiveFilter(dept)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          isActive
                            ? "bg-[#0CA6B7] text-white"
                            : "text-[#536B89] hover:text-[#111827]"
                        }`}
                      >
                        {dept}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary KPIs */}
              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0CA6B7] shadow-xs">
                    <Users size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs text-[#8493A7]">
                      Employees
                    </p>
                    <h4 className="text-xl font-extrabold text-[#111827] sm:text-2xl">
                      248
                    </h4>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1688B5] shadow-xs">
                    <Building2 size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs text-[#8493A7]">
                      Departments
                    </p>
                    <h4 className="text-xl font-extrabold text-[#111827] sm:text-2xl">
                      08
                    </h4>
                  </div>
                </div>
              </div>

              {/* Department & Role List */}
              <div className="mt-5 w-full min-w-0 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#536B89]">
                    Departments &amp; Roles
                  </h4>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0CA6B7] shadow-xs">
                    <UserPlus size={12} />
                    Select group
                  </span>
                </div>

                <div className="space-y-2.5">
                  {visibleProfiles.map((item) => {
                    const isSelected = selectedProfile?.code === item.code;

                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setSelectedCode(item.code)}
                        className={`flex w-full min-w-0 items-center gap-3.5 overflow-hidden rounded-xl border px-3.5 py-3 text-left transition-all ${
                          isSelected
                            ? "border-[#0CA6B7] bg-white shadow-sm"
                            : "border-transparent bg-white/70 hover:border-[#BCE9EC] hover:bg-white"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                            isSelected
                              ? "bg-[#0CA6B7] text-white"
                              : "bg-[#EAF9FA] text-[#0CA6B7]"
                          }`}
                        >
                          {item.code}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#111827]">
                            {item.department}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[#8493A7]">
                            {item.role}
                          </p>
                        </div>

                        <CheckCircle2
                          size={17}
                          className="shrink-0 text-emerald-500"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Department Spotlight */}
              {selectedProfile && (
                <div className="mt-5 w-full min-w-0 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0CA6B7] to-[#088A98] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0CA6B7]">
                        <BriefcaseBusiness size={18} />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="truncate text-sm font-bold text-white"
                          style={{ color: "#FFFFFF" }}
                        >
                          {selectedProfile.department}
                        </p>
                        <p
                          className="truncate text-xs text-white/85"
                          style={{ color: "rgba(255, 255, 255, 0.85)" }}
                        >
                          {selectedProfile.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      {selectedProfile.recordsCount}
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="flex min-w-0 items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2.5 text-xs font-medium text-white">
                      <FolderOpen size={15} className="shrink-0" />
                      <span className="truncate" style={{ color: "#FFFFFF" }}>
                        Employee Records
                      </span>
                    </div>
                    <div className="flex min-w-0 items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2.5 text-xs font-medium text-white">
                      <FileText size={15} className="shrink-0" />
                      <span className="truncate" style={{ color: "#FFFFFF" }}>
                        {selectedProfile.docs}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-4 text-center text-[11px] text-[#8493A7]">
                All figures and previews shown are illustrative demo data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployeeManagement;