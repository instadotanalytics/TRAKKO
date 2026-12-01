import { useState } from "react";
import {
  Wallet,
  Receipt,
  FileText,
  IndianRupee,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const payrollFeatures = [
  "Employee salary records",
  "Salary processing workflow",
  "Salary slip management",
  "Payroll summaries",
  "PF and ESIC information records",
  "Employee payment information",
];

const payrollModules = [
  {
    icon: Receipt,
    title: "Salary Processing",
    tag: "Workflow",
  },
  {
    icon: FileText,
    title: "Salary Slip Records",
    tag: "248 Payslips",
  },
  {
    icon: Calculator,
    title: "Payroll Information",
    tag: "Summaries",
  },
  {
    icon: ShieldCheck,
    title: "PF & ESIC Records",
    tag: "HR Records",
  },
];

const PayrollManagement = () => {
  const [cycleSynced, setCycleSynced] = useState(false);

  return (
    <section className="relative overflow-hidden bg-white py-14 lg:py-20">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              Payroll Management
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Organize Payroll
              <span className="block text-[#0CA6B7]">
                And Salary Management
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base">
              Keep employee salary details and payroll information organized.
              Manage salary records, payslips and employee payroll information
              through a centralized workflow.
            </p>

            {/* 2-Column Features Checklist */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {payrollFeatures.map((item) => (
                <div
                  key={item}
                  className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 transition hover:border-[#BCE9EC] hover:bg-[#F4FCFD]"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-xs font-semibold text-[#334155] sm:text-[13px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="/book-a-demo"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
            >
              Explore Payroll Features
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Right Interactive Payroll Console */}
          <div className="relative min-w-0 w-full">
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full bg-[#0CA6B7]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative w-full min-w-0 overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white p-4 shadow-2xl shadow-slate-200/70 sm:p-6">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                    <Wallet size={21} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-[#111827] sm:text-lg">
                      Payroll Overview
                    </h3>
                    <p className="truncate text-[11px] text-[#8493A7]">
                      Illustrative demo data
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                    cycleSynced
                      ? "bg-emerald-50 text-emerald-600"
                      : "border border-[#CBEFF2] bg-[#F0FBFC] text-[#0CA6B7]"
                  }`}
                >
                  {cycleSynced ? "Demo Synced ✓" : "Centralized Flow"}
                </span>
              </div>

              {/* Deep Ocean-Teal Salary Hero Card */}
              <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-5">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-[22px] border-white/10"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#9BC0C6]">
                      Illustrative Payroll Summary
                    </p>

                    <div className="mt-2 flex items-center gap-1.5">
                      <IndianRupee
                        size={24}
                        className="shrink-0 text-[#5EEAD4]"
                      />
                      <h4 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                        <span
                          className="text-white"
                          style={{ color: "#FFFFFF" }}
                        >
                          24,80,000
                        </span>
                      </h4>
                    </div>

                    <p className="mt-1.5 text-[11px] text-[#9BC0C6]">
                      Sample amount only – not actual payroll data.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCycleSynced((prev) => !prev)}
                    className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      cycleSynced
                        ? "bg-white/15 text-white hover:bg-white/25"
                        : "bg-[#10B8C9] text-white shadow-md shadow-[#10B8C9]/30 hover:bg-[#0CA6B7]"
                    }`}
                  >
                    {cycleSynced ? "Reset Preview" : "Run Demo Cycle"}
                  </button>
                </div>

                {/* Progress Strip */}
                <div className="relative z-10 mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#14C8D8] transition-all duration-500"
                    style={{ width: cycleSynced ? "100%" : "72%" }}
                  />
                </div>

                {/* Embedded Frosted Stats */}
                <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-2.5">
                    <p className="truncate text-[11px] text-[#9BC0C6]">
                      Employees
                    </p>
                    <p
                      className="mt-0.5 text-lg font-extrabold text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      248
                    </p>
                  </div>

                  <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-2.5">
                    <p className="truncate text-[11px] text-[#9BC0C6]">
                      Payslips
                    </p>
                    <p
                      className="mt-0.5 text-lg font-extrabold text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      248
                    </p>
                  </div>
                </div>
              </div>

              {/* 2x2 Payroll Modules Grid */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {payrollModules.map(({ icon: Icon, title, tag }) => (
                  <div
                    key={title}
                    className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-3 transition hover:border-[#BCE9EC] hover:bg-white"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7]">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#111827] sm:text-[13px]">
                        {title}
                      </p>
                      <p className="truncate text-[11px] text-[#8493A7]">
                        {cycleSynced ? "Synced ✓" : tag}
                      </p>
                    </div>

                    <CheckCircle2
                      size={16}
                      className={`shrink-0 transition-colors ${
                        cycleSynced ? "text-emerald-500" : "text-[#0CA6B7]"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <p className="mt-4 text-center text-[10px] leading-4 text-[#8493A7]">
                Sample figures are illustrative. Statutory calculations and
                filings must be verified separately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PayrollManagement;