import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const modules = [
  {
    number: "01",
    title: "Employee Management",
    detail: "Centralized profiles, roles, documents & department records.",
  },
  {
    number: "02",
    title: "Attendance & Geo-Fencing",
    detail: "Location-verified check-ins across office and field teams.",
  },
  {
    number: "03",
    title: "Payroll & Salary Records",
    detail: "Streamlined salary processing, payslips & PF/ESIC records.",
  },
  {
    number: "04",
    title: "Leave & Expense Management",
    detail: "Structured leave requests, travel & expense approvals.",
  },
  {
    number: "05",
    title: "Timesheets & Reports",
    detail: "Daily, weekly and monthly operational visibility in one view.",
  },
];

const AboutCTA = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const benefits = [
    "Manage employee information",
    "Simplify HR and payroll operations",
    "Organize attendance and workforce activities",
    "Access workforce reports",
  ];

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % modules.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const activeModule = modules[activeIndex];

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0CA6B7] via-[#0B99A8] to-[#087E8B] px-6 py-9 sm:px-10 lg:px-12 lg:py-11">
          {/* Background Decorations */}
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white sm:text-sm">
                <Sparkles size={15} />
                Let&apos;s Work Together
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                <span className="text-white" style={{ color: "#FFFFFF" }}>
                  Let&apos;s Make Workforce Management Simpler
                </span>
              </h2>

              <p
                className="mt-3.5 max-w-xl text-sm leading-6 text-white/90 sm:text-base sm:leading-7"
                style={{ color: "rgba(255, 255, 255, 0.9)" }}
              >
                Discover how TRAKKO can help organize your employee management,
                HR operations, attendance, payroll and everyday workforce
                activities.
              </p>

              {/* Benefits Grid */}
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-white"
                    />
                    <span className="text-xs font-medium leading-5 text-white sm:text-sm">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0CA6B7] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F0FBFC]"
                >
                  <CalendarCheck size={17} />
                  Book a Free Demo
                  <ArrowRight size={16} />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <MessageCircle size={17} />
                  Contact Us
                </a>
              </div>
            </div>

            {/* Right: Interactive "Meet TRAKKO" Card */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="mx-auto w-full max-w-md"
            >
              <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-2xl shadow-black/15 sm:p-6">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111827]">
                        Meet TRAKKO
                      </h3>
                      <p className="text-xs text-[#536B89]">
                        Centralized workforce platform
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[#F0FBFC] px-2.5 py-1 text-[10px] font-bold text-[#0CA6B7] ring-1 ring-[#CBEFF2]">
                    5 Core Areas
                  </span>
                </div>

                {/* Interactive Module List */}
                <div className="mt-3.5 space-y-1.5">
                  {modules.map((item, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <button
                        key={item.number}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        onMouseEnter={() => setActiveIndex(index)}
                        aria-pressed={isActive}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-all ${
                          isActive
                            ? "border-[#0CA6B7] bg-[#F0FBFC]"
                            : "border-transparent bg-[#F8FAFC] hover:border-[#E5EAF0]"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold transition-colors ${
                            isActive
                              ? "bg-[#0CA6B7] text-white"
                              : "bg-white text-[#0CA6B7] ring-1 ring-[#E5EAF0]"
                          }`}
                        >
                          {item.number}
                        </span>

                        <span
                          className={`flex-1 truncate text-xs font-semibold sm:text-[13px] ${
                            isActive ? "text-[#111827]" : "text-[#475569]"
                          }`}
                        >
                          {item.title}
                        </span>

                        <CheckCircle2
                          size={15}
                          className={`shrink-0 transition-colors ${
                            isActive ? "text-[#0CA6B7]" : "text-[#CBD5E1]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Live Detail Strip */}
                <div className="mt-3.5 rounded-xl border border-[#CBEFF2] bg-[#F0FBFC] px-3.5 py-2.5">
                  <p className="text-[11px] font-bold text-[#0CA6B7]">
                    {activeModule.number} &middot; {activeModule.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#536B89]">
                    {activeModule.detail}
                  </p>
                </div>

                {/* Bottom Card Bar */}
                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-bold text-[#111827]">
                      One Platform. Complete Visibility.
                    </p>
                    <p className="text-[11px] text-[#8493A7]">
                      Explore the TRAKKO platform.
                    </p>
                  </div>

                  <a
                    href="/features"
                    aria-label="Explore TRAKKO features"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0CA6B7] text-white transition hover:bg-[#098C9B]"
                  >
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;