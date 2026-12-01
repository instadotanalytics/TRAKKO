import { useState } from "react";
import {
  CalendarDays,
  Plane,
  Receipt,
  Wallet,
  CheckCircle2,
  ArrowRight,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

const leaveFeatures = [
  "Employee leave applications",
  "Leave approval workflows",
  "Leave records and balances",
  "Employee expense submissions",
  "Expense review and approvals",
  "Travel request management",
];

const LeaveExpenseManagement = () => {
  const [leaveApproved, setLeaveApproved] = useState(false);
  const [expenseReviewed, setExpenseReviewed] = useState(false);

  return (
    <section className="w-full overflow-hidden bg-white py-14 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* SECTION HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
            Leave &amp; Expense Management
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
            Simplify Employee Requests
            <span className="mt-1 block text-[#0CA6B7]">
              And Expense Workflows
            </span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#536B89] sm:text-base">
            Organize leave applications, travel requests and expense records
            with structured employee workflows.
          </p>
        </div>

        {/* ONE ROW: LEAVE & EXPENSE CARDS SIDE BY SIDE */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
          {/* =====================================
              CARD 1 (LIGHT): LEAVE MANAGEMENT
          ===================================== */}
          <div className="flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-[#CBEFF2] bg-white shadow-lg shadow-slate-200/60 transition-all duration-300 hover:-translate-y-1">
            {/* Upper Ice-Teal Header Band */}
            <div className="border-b border-[#CBEFF2] bg-gradient-to-br from-[#F0FBFC] to-[#E3F7F9] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/25">
                  <CalendarDays size={24} />
                </div>

                <span className="rounded-full border border-[#BCE9EC] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                  01 &middot; Leave Workflow
                </span>
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-[#111827] sm:text-2xl">
                Leave Management
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#536B89]">
                Manage employee leave requests, approval processes and leave
                records through a centralized system.
              </p>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div className="space-y-3">
                {leaveFeatures.slice(0, 3).map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF9FA] text-[#0CA6B7]">
                      <CheckCircle2 size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm font-medium text-[#334155]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Leave Request Interactive Preview */}
              <div className="mt-6 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-bold text-[#111827]">
                    Leave Request Preview
                  </h4>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors ${
                      leaveApproved
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {leaveApproved ? "Approved ✓" : "Pending"}
                  </span>
                </div>

                {/* Applicant Row + Action */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF0] pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF9FA] text-[#0CA6B7]">
                      <Users size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111827]">
                        Operations Team
                      </p>
                      <p className="text-xs text-[#8493A7]">
                        Casual Leave &middot; Illustrative Demo
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLeaveApproved((prev) => !prev)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                      leaveApproved
                        ? "border border-[#E5EAF0] bg-white text-[#536B89] hover:text-[#111827]"
                        : "bg-[#0CA6B7] text-white shadow-sm hover:bg-[#098C9B]"
                    }`}
                  >
                    {leaveApproved ? "Reset Demo" : "Approve Request"}
                  </button>
                </div>

                {/* Balance Bar */}
                <div className="mt-3.5">
                  <div className="flex justify-between text-[11px] font-semibold text-[#536B89]">
                    <span>Leave Balance</span>
                    <span className="text-[#0CA6B7]">
                      {leaveApproved ? "6 / 12 Days Left" : "8 / 12 Days Left"}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#E5EAF0]">
                    <div
                      className="h-full rounded-full bg-[#0CA6B7] transition-all duration-500"
                      style={{ width: leaveApproved ? "50%" : "67%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================
              CARD 2 (DARK OCEAN-TEAL): EXPENSE & TRAVEL MANAGEMENT
          ===================================== */}
          <div className="flex w-full min-w-0 flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] shadow-lg shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1">
            {/* Upper Header Band */}
            <div className="border-b border-white/10 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B8C9] text-white shadow-md shadow-[#10B8C9]/30">
                  <Receipt size={24} />
                </div>

                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                  02 &middot; Expense &amp; Travel
                </span>
              </div>

              <h3 className="mt-4 text-xl font-extrabold sm:text-2xl">
                <span className="text-white" style={{ color: "#FFFFFF" }}>
                  Expense &amp; Travel Management
                </span>
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#B7D5D9]">
                Keep employee expenses, travel requests and reimbursement
                information organized for easier review.
              </p>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div className="space-y-3">
                {leaveFeatures.slice(3).map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10B8C9]/20 text-[#2DD4BF]">
                      <CheckCircle2 size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm font-medium text-[#E2F3F5]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Frosted Glass Expense Request Preview */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-bold">
                    <span className="text-white" style={{ color: "#FFFFFF" }}>
                      Expense Request Preview
                    </span>
                  </h4>

                  <button
                    type="button"
                    onClick={() => setExpenseReviewed((prev) => !prev)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
                      expenseReviewed
                        ? "bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/40"
                        : "bg-[#10B8C9] text-white hover:bg-[#0CA6B7]"
                    }`}
                  >
                    {expenseReviewed ? "Reviewed ✓" : "Mark Reviewed"}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3.5 border-t border-white/10 pt-4">
                  {/* TRAVEL */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B8C9]/20 text-[#5EEAD4]">
                      <Plane size={18} />
                    </div>

                    <p className="mt-2.5 text-xs text-[#9BC0C6]">
                      Travel Request
                    </p>
                    <p
                      className="mt-0.5 text-sm font-bold text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      {expenseReviewed ? "Approved" : "Site Visit"}
                    </p>
                  </div>

                  {/* EXPENSE */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B8C9]/20 text-[#5EEAD4]">
                      <Wallet size={18} />
                    </div>

                    <p className="mt-2.5 text-xs text-[#9BC0C6]">
                      Expense Record
                    </p>
                    <p
                      className="mt-0.5 text-sm font-bold text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      {expenseReviewed ? "Verified" : "Sample"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#CBEFF2] bg-[#F7FAFC] px-6 py-4 sm:flex-row">
          <p className="text-center text-sm leading-6 text-[#536B89] sm:text-left sm:text-base">
            Bring leave, travel and employee expense workflows together with
            TRAKKO.
          </p>

          <Link
            to="/book-a-demo"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition-all hover:-translate-y-0.5 hover:bg-[#098D9B]"
          >
            Book a Demo
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LeaveExpenseManagement;