import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Users,
  MapPin,
  BarChart3,
  BriefcaseBusiness,
} from "lucide-react";

const solutionCards = [
  {
    id: "office",
    icon: Building2,
    title: "Office Workforce",
    subtitle: "Employee and HR management",
    iconBg: "bg-[#EAF9FA]",
    iconText: "text-[#0CA6B7]",
    detail: "Organize attendance, shifts, leave and payroll for office teams.",
    tag: "In-Office",
  },
  {
    id: "field",
    icon: MapPin,
    title: "Field Workforce",
    subtitle: "Location and activity records",
    iconBg: "bg-blue-50",
    iconText: "text-[#1688B5]",
    detail: "Track geo-fenced check-ins, site visits and travel logs.",
    tag: "On-Field",
  },
  {
    id: "employees",
    icon: Users,
    title: "Employee Management",
    subtitle: "Centralized employee information",
    iconBg: "bg-orange-50",
    iconText: "text-orange-500",
    detail: "Maintain profiles, departments, designations and HR docs.",
    tag: "Core HR",
  },
  {
    id: "reporting",
    icon: BarChart3,
    title: "Business Reporting",
    subtitle: "Workforce reports and summaries",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    detail: "Review daily, weekly and monthly operational reports.",
    tag: "Analytics",
  },
];

const SolutionsHero = () => {
  const [selectedId, setSelectedId] = useState("office");
  const [isPaused, setIsPaused] = useState(false);

  const benefits = [
    "For office and field employees",
    "Centralized workforce management",
    "Attendance and payroll management",
    "Daily workforce reporting",
  ];

  useEffect(() => {
    if (
      isPaused ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = solutionCards.findIndex((s) => s.id === prev);
        return solutionCards[(idx + 1) % solutionCards.length].id;
      });
    }, 3800);

    return () => clearInterval(timer);
  }, [selectedId, isPaused]);

  const activeSolution =
    solutionCards.find((s) => s.id === selectedId) || solutionCards[0];
  const ActiveIcon = activeSolution.icon;

  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-9 sm:pb-14 sm:pt-10 lg:pb-14 lg:pt-9">
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-32 h-96 w-96 rounded-full bg-[#1688B5]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Left Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              TRAKKO Business Solutions
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:mt-3.5 lg:text-[42px]">
              Workforce Solutions
              <span className="relative block w-fit text-[#0CA6B7]">
                Designed Around
                <svg
                  viewBox="0 0 260 12"
                  className="mt-1 h-2.5 w-full"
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
              Your Business
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#536B89] sm:text-base sm:leading-8 lg:mt-3.5 lg:leading-7">
              Every business manages its workforce differently. TRAKKO brings
              employee management, attendance, payroll, field tracking and
              reporting together to support your everyday business operations.
            </p>

            {/* Benefits: 1 per row on Mobile (original), 2 per row on Desktop */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:mt-4 lg:gap-2.5">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 sm:py-3 lg:py-2.5"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-xs font-semibold text-[#334155] sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons: Same row on Mobile & Desktop */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 lg:mt-6">
              <a
                href="/book-a-demo"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0CA6B7] px-3 py-3.5 text-[13px] font-semibold text-white shadow-lg shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B] sm:gap-2 sm:px-7 sm:py-4 sm:text-sm lg:px-6 lg:py-3.5"
              >
                Find Your Solution
                <ArrowRight
                  size={16}
                  className="shrink-0 sm:h-[18px] sm:w-[18px]"
                />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-[#DCE5ED] bg-white px-3 py-3.5 text-[13px] font-semibold text-[#111827] transition hover:border-[#0CA6B7] hover:bg-[#F0FBFC] hover:text-[#0CA6B7] sm:px-7 sm:py-4 sm:text-sm lg:px-6 lg:py-3.5"
              >
                Talk to Our Team
              </a>
            </div>
          </div>

          {/* Right Interactive Solutions Hub */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative min-w-0 w-full"
          >
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full bg-[#0CA6B7]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative w-full min-w-0 overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white p-5 shadow-2xl shadow-slate-200/70 sm:p-6 lg:p-5">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4 lg:pb-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                    Business Solutions
                  </p>
                  <h3 className="mt-0.5 truncate text-lg font-extrabold text-[#111827] sm:text-xl">
                    One Connected Platform
                  </h3>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                  <BriefcaseBusiness size={22} />
                </div>
              </div>

              {/* Compact 2x2 Interactive Solution Tiles */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-3.5 lg:gap-2.5">
                {solutionCards.map((card) => {
                  const Icon = card.icon;
                  const isActive = card.id === selectedId;

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedId(card.id)}
                      onMouseEnter={() => setSelectedId(card.id)}
                      aria-pressed={isActive}
                      className={`group flex min-w-0 items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4 lg:p-3.5 ${
                        isActive
                          ? "border-[#0CA6B7] bg-[#F2FCFD] shadow-sm ring-1 ring-[#0CA6B7]/20"
                          : "border-[#E5EAF0] bg-[#F8FAFC] hover:border-[#BCE9EC] hover:bg-white"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-[#0CA6B7] text-white"
                            : `${card.iconBg} ${card.iconText}`
                        }`}
                      >
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <h4 className="truncate text-sm font-bold text-[#111827]">
                            {card.title}
                          </h4>
                        </div>
                        <p className="mt-0.5 text-xs leading-5 text-[#536B89]">
                          {card.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dark Ocean-Teal Live Solution Highlight */}
              <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-4 sm:p-5 lg:mt-3.5 lg:p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B8C9] text-white">
                      <ActiveIcon size={19} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                        {activeSolution.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-[#D6ECEF]">
                        {activeSolution.detail}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#5EEAD4]">
                    {activeSolution.tag}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 lg:mt-3 lg:pt-2.5">
                  <div>
                    <h4 className="text-xs font-bold sm:text-sm">
                      <span className="text-white" style={{ color: "#FFFFFF" }}>
                        Built for Different Workforce Needs
                      </span>
                    </h4>
                    <p className="text-[11px] text-[#9BC0C6]">
                      Organize your business workforce from one platform.
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {solutionCards.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedId(card.id)}
                        aria-label={`Preview ${card.title}`}
                        className={`h-2 rounded-full transition-all ${
                          card.id === selectedId
                            ? "w-5 bg-[#14C8D8]"
                            : "w-2 bg-white/25 hover:bg-white/50"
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

export default SolutionsHero;