import { useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const toolkitItems = [
  {
    number: "01",
    title: "Employee Management",
    detail: "Centralized profiles, departments & HR records",
  },
  {
    number: "02",
    title: "Attendance Management",
    detail: "Daily check-ins, working hours & shift logs",
  },
  {
    number: "03",
    title: "Payroll Management",
    detail: "Organized salary sheets, payslips & PF/ESIC",
  },
  {
    number: "04",
    title: "Geo-Fencing & Tracking",
    detail: "Location-verified visibility for field teams",
  },
  {
    number: "05",
    title: "Leave & Expense Management",
    detail: "Structured leave requests & claim approvals",
  },
  {
    number: "06",
    title: "Reports & Analytics",
    detail: "Daily, weekly & monthly operational insights",
  },
];

const FeaturesCTA = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeTool = toolkitItems[selectedIdx];

  return (
    <section className="bg-white py-8 lg:py-10">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0CA6B7] via-[#0B99A8] to-[#087E8B] px-6 py-6 sm:px-8 lg:px-10 lg:py-7">
          {/* Background Decorations */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[36px] border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white">
                <Sparkles size={14} />
                Get Started With TRAKKO
              </div>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[32px]">
                <span className="text-white" style={{ color: "#FFFFFF" }}>
                  Ready to Explore a Smarter Way to Manage Your Workforce?
                </span>
              </h2>

              <p
                className="mt-2.5 max-w-lg text-sm leading-6 text-white/90"
                style={{ color: "rgba(255, 255, 255, 0.9)" }}
              >
                Discover how TRAKKO brings employee management, attendance,
                payroll, tracking and reporting together in one platform.
              </p>

              <div className="mt-4 space-y-2">
                {[
                  "Explore workforce management features",
                  "Understand the platform capabilities",
                  "See how TRAKKO fits your operations",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="shrink-0 text-white" />
                    <span className="text-xs font-medium text-white sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0CA6B7] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F0FBFC]"
                >
                  <CalendarCheck size={16} />
                  Book a Demo
                  <ArrowRight size={15} />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <MessageCircle size={16} />
                  Contact Us
                </a>
              </div>
            </div>

            {/* Right: Wider & Roomier Frosted Glass 2x3 Toolkit Card */}
            <div className="rounded-2xl border border-white/25 bg-white/10 p-5 shadow-xl shadow-black/10 backdrop-blur-md sm:p-6">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-3.5">
                <div>
                  <h3 className="text-xl font-extrabold">
                    <span className="text-white" style={{ color: "#FFFFFF" }}>
                      TRAKKO Platform
                    </span>
                  </h3>
                  <p
                    className="mt-0.5 text-xs text-white/85 sm:text-sm"
                    style={{ color: "rgba(255, 255, 255, 0.85)" }}
                  >
                    Your workforce management toolkit.
                  </p>
                </div>

                <span
                  className="shrink-0 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold text-white"
                  style={{ color: "#FFFFFF" }}
                >
                  6 Modules
                </span>
              </div>

              {/* Roomy 2x3 Interactive Grid */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {toolkitItems.map((item, index) => {
                  const isActive = index === selectedIdx;

                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => setSelectedIdx(index)}
                      onMouseEnter={() => setSelectedIdx(index)}
                      aria-pressed={isActive}
                      className={`group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                        isActive
                          ? "border-white bg-white shadow-md"
                          : "border-white/20 bg-white/10 hover:border-white/40 hover:bg-white/15"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-[#0CA6B7] text-white"
                            : "bg-white text-[#0CA6B7]"
                        }`}
                      >
                        {item.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <span
                          className={`block text-sm font-bold leading-snug ${
                            isActive ? "text-[#111827]" : "text-white"
                          }`}
                          style={isActive ? undefined : { color: "#FFFFFF" }}
                        >
                          {item.title}
                        </span>
                      </div>

                      <CheckCircle2
                        size={16}
                        className={`shrink-0 ${
                          isActive ? "text-[#0CA6B7]" : "text-white/80"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Module Info + White Summary Bar */}
              <div className="mt-4 rounded-xl bg-white p-3.5 shadow-md sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
                    {activeTool.number} &middot; {activeTool.title}
                  </span>
                  <span className="rounded-full bg-[#F0FBFC] px-2.5 py-0.5 text-[11px] font-bold text-[#0CA6B7]">
                    Included
                  </span>
                </div>

                <p className="mt-1 text-xs font-medium leading-5 text-[#536B89] sm:text-sm">
                  {activeTool.detail}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5EAF0] pt-2.5">
                  <span className="text-xs font-bold text-[#111827] sm:text-[13px]">
                    One Platform. Complete Workforce Management.
                  </span>
                  <span className="text-xs font-bold text-[#0CA6B7]">
                    Discover TRAKKO
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesCTA;