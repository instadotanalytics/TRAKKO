import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Target,
  ShieldCheck,
} from "lucide-react";

const pillars = [
  {
    id: "people",
    number: "01",
    icon: Users,
    title: "People Management",
    subtitle: "Keep employee information organized.",
    accentBg: "bg-[#EAF9FA]",
    accentText: "text-[#0CA6B7]",
    tags: ["Employee Profiles", "Departments & Roles", "Document Records"],
    metricLabel: "Centralized Directory",
    metricValue: "100% Unified",
  },
  {
    id: "efficiency",
    number: "02",
    icon: Target,
    title: "Operational Efficiency",
    subtitle: "Bring everyday workforce activities together.",
    accentBg: "bg-sky-50",
    accentText: "text-[#1688B5]",
    tags: ["Attendance & Shifts", "Payroll Sync", "Field Visibility"],
    metricLabel: "Connected Modules",
    metricValue: "All-in-One Hub",
  },
  {
    id: "workflows",
    number: "03",
    icon: ShieldCheck,
    title: "Organized Workflows",
    subtitle: "Support structured HR processes.",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-600",
    tags: ["Leave Approvals", "Expense Tracking", "Audit-Ready Logs"],
    metricLabel: "Approval Pipeline",
    metricValue: "Clear & Traceable",
  },
];

const AboutHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pillars.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const active = pillars[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-22">
      {/* Subtle Ambient Background */}
      <div
        className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-32 h-96 w-96 rounded-full bg-[#1688B5]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              About TRAKKO
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
              Simplifying the Way
              <span className="relative block w-fit text-[#0CA6B7]">
                Businesses Manage
                <svg
                  viewBox="0 0 260 12"
                  className="mt-0.5 h-2.5 w-full"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C75 2.5 180 1.5 257 6.5"
                    stroke="#0CA6B7"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              Their Workforce
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#536B89] sm:text-base sm:leading-7">
              TRAKKO is designed to bring workforce management and everyday HR
              operations together in one platform. From employee management and
              attendance to payroll, field tracking and reports, we help
              businesses organize their workforce activities more efficiently.
            </p>

            {/* Highlights */}
            <div className="mt-6 space-y-2.5">
              {[
                "Simplified employee management",
                "Organized HR and workforce operations",
                "Better visibility into daily activities",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-sm font-medium text-[#536B89]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="/book-a-demo"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
              >
                Discover TRAKKO
                <ArrowRight size={17} />
              </a>

              <a
                href="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5ED] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition hover:border-[#0CA6B7] hover:bg-[#F0FBFC] hover:text-[#0CA6B7]"
              >
                Explore Features
              </a>
            </div>
          </div>

          {/* Right: Interactive Approach Bento Hub */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full bg-[#0CA6B7]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white p-5 shadow-2xl shadow-slate-200/70 sm:p-6">
              {/* Top Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                    Our Approach
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#111827] sm:text-xl">
                    People First. Progress Always.
                  </h2>
                </div>

                <span className="rounded-xl border border-[#CBEFF2] bg-[#F0FBFC] px-3 py-1.5 text-right">
                  <span className="block text-[10px] font-medium text-[#536B89]">
                    Built Around
                  </span>
                  <span className="block text-xs font-bold text-[#0CA6B7]">
                    Workforce Needs
                  </span>
                </span>
              </div>

              {/* 3 Interactive Pillar Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {pillars.map((pillar, index) => {
                  const Icon = pillar.icon;
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      className={`group flex flex-col items-start rounded-xl border p-3 text-left transition-all duration-200 ${
                        isActive
                          ? "border-[#0CA6B7] bg-[#F0FBFC] shadow-xs"
                          : "border-[#E5EAF0] bg-[#F8FAFC] hover:border-[#BCE9EC] hover:bg-white"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                            isActive
                              ? "bg-[#0CA6B7] text-white"
                              : `${pillar.accentBg} ${pillar.accentText}`
                          }`}
                        >
                          <Icon size={15} />
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#94A3B8]">
                          {pillar.number}
                        </span>
                      </div>

                      <span className="mt-2.5 text-xs font-bold leading-4 text-[#111827]">
                        {pillar.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Spotlight Stage */}
              <div className="mt-4 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${active.accentBg} ${active.accentText}`}
                    >
                      <ActiveIcon size={22} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111827]">
                        {active.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#536B89]">
                        {active.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="hidden rounded-lg border border-[#E5EAF0] bg-white px-2.5 py-1 text-right sm:block">
                    <span className="block text-[10px] text-[#8493A7]">
                      {active.metricLabel}
                    </span>
                    <span className="block text-[11px] font-bold text-[#0CA6B7]">
                      {active.metricValue}
                    </span>
                  </span>
                </div>

                {/* Pillar Capability Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-white px-2.5 py-1 text-xs font-medium text-[#536B89]"
                    >
                      <CheckCircle2 size={12} className="text-[#0CA6B7]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Signature Banner */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0CA6B7] to-[#098C9B] px-5 py-4">
                <div>
                  <p className="text-xs font-medium text-white/85">
                    The TRAKKO Approach
                  </p>
                  <p
                    className="mt-0.5 text-base font-bold text-white sm:text-lg"
                    style={{ color: "#FFFFFF" }}
                  >
                    One Platform for Your Workforce Operations.
                  </p>
                </div>

                <a
                  href="/book-a-demo"
                  aria-label="Discover TRAKKO"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white hover:text-[#0CA6B7]"
                >
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;