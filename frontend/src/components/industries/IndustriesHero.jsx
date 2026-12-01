import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  ShoppingBag,
  Truck,
  Building2,
} from "lucide-react";

const industries = [
  {
    id: "corporate",
    icon: Building2,
    name: "Corporate",
    subtitle: "Workforce Management",
    iconBg: "bg-[#EAF9FA]",
    iconText: "text-[#0CA6B7]",
    summary:
      "Centralize employee profiles, attendance, payroll and daily HR operations for office teams.",
  },
  {
    id: "retail",
    icon: ShoppingBag,
    name: "Retail",
    subtitle: "Workforce Management",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    summary:
      "Coordinate store teams, shift schedules and attendance visibility across retail locations.",
  },
  {
    id: "manufacturing",
    icon: Factory,
    name: "Manufacturing",
    subtitle: "Workforce Management",
    iconBg: "bg-sky-50",
    iconText: "text-[#1688B5]",
    summary:
      "Organize plant departments, shift hours, overtime and daily workforce timesheets.",
  },
  {
    id: "logistics",
    icon: Truck,
    name: "Logistics",
    subtitle: "Workforce Management",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    summary:
      "Track field teams, working hours and daily delivery activities through one platform.",
  },
];

const highlights = [
  "Solutions for office and field teams",
  "Centralized employee management",
  "Simplified workforce operations",
];

const IndustriesHero = () => {
  const [activeId, setActiveId] = useState("corporate");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      isPaused ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = industries.findIndex((item) => item.id === prev);
        return industries[(idx + 1) % industries.length].id;
      });
    }, 3600);

    return () => clearInterval(timer);
  }, [activeId, isPaused]);

  const activeIndustry =
    industries.find((item) => item.id === activeId) || industries[0];
  const ActiveIcon = activeIndustry.icon;

  return (
    <section className="relative overflow-x-hidden bg-white pb-10 pt-8 sm:pb-12 sm:pt-10 lg:pb-14 lg:pt-10">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-20 h-80 w-80 rounded-full bg-[#0CA6B7]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-28 h-80 w-80 rounded-full bg-[#1688B5]/5 blur-3xl"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Left Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:px-4 sm:py-1.5 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              Industries We Serve
            </span>

            <h1 className="mt-3.5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-[44px]">
              Workforce Management for{" "}
              <span className="relative inline-block max-w-full text-[#0CA6B7]">
                Every Industry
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
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#536B89] sm:mt-4 sm:text-base sm:leading-7">
              Every industry has different workforce challenges. TRAKKO helps
              businesses manage employees, attendance, payroll and daily
              operations through one centralized platform.
            </p>

            {/* Compact Checklist Pills */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-5">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="min-w-0 break-words text-xs font-semibold text-[#334155] sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons: Side-by-Side on Mobile & Desktop */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-3.5">
              <a
                href="/book-a-demo"
                className="primary-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-xs sm:gap-2 sm:text-sm"
              >
                Book a Demo
                <ArrowRight size={16} className="shrink-0" />
              </a>

              <a
                href="/contact"
                className="outline-btn inline-flex items-center justify-center whitespace-nowrap text-xs sm:text-sm"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Interactive Industries Overview */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative min-w-0 w-full"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-6 h-48 w-48 rounded-full bg-[#0CA6B7]/10 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white p-4 shadow-xl shadow-slate-200/70 sm:p-5">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E5EAF0] pb-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                    Sector Coverage
                  </p>
                  <h3 className="mt-0.5 break-words text-lg font-extrabold text-[#111827] sm:text-xl">
                    Industries Overview
                  </h3>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#BCE9EC] bg-[#F2FCFD] px-3 py-1 text-[11px] font-semibold text-[#0CA6B7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
                  {activeIndustry.name}
                </span>
              </div>

              {/* Compact 2x2 Industry Grid (Mobile & Desktop) */}
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:gap-3">
                {industries.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeId;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      aria-pressed={isActive}
                      className={`group flex min-w-0 flex-col items-start rounded-2xl border p-3 text-left transition-all duration-200 sm:p-3.5 ${
                        isActive
                          ? "border-[#0CA6B7] bg-[#F2FCFD] shadow-sm ring-1 ring-[#0CA6B7]/20"
                          : "border-[#E5EAF0] bg-[#F8FAFC] hover:border-[#BCE9EC] hover:bg-white"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors sm:h-10 sm:w-10 ${
                            isActive
                              ? "bg-[#0CA6B7] text-white"
                              : `${item.iconBg} ${item.iconText}`
                          }`}
                        >
                          <Icon size={18} />
                        </div>

                        <span
                          className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                            isActive ? "bg-[#0CA6B7]" : "bg-[#DCE5ED]"
                          }`}
                        />
                      </div>

                      <h4 className="mt-2.5 w-full break-words text-xs font-bold text-[#111827] sm:text-sm">
                        {item.name}
                      </h4>
                      <p className="mt-0.5 w-full break-words text-[10px] text-[#536B89] sm:text-[11px]">
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Ocean-Teal Live Industry Spotlight */}
              <div className="mt-3.5 rounded-2xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-3.5 sm:p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10B8C9] text-white">
                    <ActiveIcon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                      {activeIndustry.name} Workforce
                    </p>
                    <p className="mt-0.5 break-words text-xs leading-5 text-[#D6ECEF]">
                      {activeIndustry.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                  <span className="text-[11px] text-[#9BC0C6]">
                    Illustrative industry categories.
                  </span>

                  <div className="flex items-center gap-1.5">
                    {industries.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        aria-label={`Select ${item.name}`}
                        className={`h-1.5 rounded-full transition-all ${
                          item.id === activeId
                            ? "w-5 bg-[#14C8D8]"
                            : "w-1.5 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;