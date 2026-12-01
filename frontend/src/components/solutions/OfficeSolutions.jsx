import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Users,
  CalendarCheck,
  Wallet,
  FileText,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Users,
    number: "01",
    tag: "Core HR",
    title: "Employee Management",
    description:
      "Maintain employee profiles, documents, department details and important information in one place.",
    iconBg: "bg-[#EAF9FA]",
    iconText: "text-[#0CA6B7]",
    statLabel: "Centralized Directory",
    statValue: "248 Active Profiles",
    bullets: ["Employee profiles", "Departments & roles", "Unified records"],
  },
  {
    icon: CalendarCheck,
    number: "02",
    tag: "Presence",
    title: "Attendance Management",
    description:
      "Manage employee attendance, working hours, shifts and leave records.",
    iconBg: "bg-sky-50",
    iconText: "text-[#1688B5]",
    statLabel: "Daily Tracking",
    statValue: "Check-In, Shifts & Leave",
    bullets: ["Daily attendance", "Shift schedules", "Leave tracking"],
  },
  {
    icon: Wallet,
    number: "03",
    tag: "Payroll",
    title: "Payroll Management",
    description:
      "Simplify salary processing, salary slips and payroll-related records.",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    statLabel: "Salary Workflow",
    statValue: "248 Payslips Organized",
    bullets: ["Salary processing", "Digital salary slips", "Payroll records"],
  },
  {
    icon: FileText,
    number: "04",
    tag: "Documents",
    title: "Employee Documents",
    description:
      "Keep employee information and important documents organized.",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    statLabel: "Digital Vault",
    statValue: "Structured HR Files",
    bullets: ["Offer & ID docs", "Quick retrieval", "Profile attachments"],
  },
  {
    icon: Clock,
    number: "05",
    tag: "Time Logs",
    title: "Working Hours",
    description:
      "Monitor working hours, overtime and employee timesheets.",
    iconBg: "bg-violet-50",
    iconText: "text-violet-600",
    statLabel: "Productivity",
    statValue: "Hours & Overtime Logs",
    bullets: ["Working hours", "Overtime entries", "Timesheet review"],
  },
  {
    icon: Building2,
    number: "06",
    tag: "Branches",
    title: "Multiple Locations",
    description:
      "Manage employees working across different office locations.",
    iconBg: "bg-cyan-50",
    iconText: "text-[#0CA6B7]",
    statLabel: "Multi-Office",
    statValue: "All Branches Connected",
    bullets: ["Branch mapping", "Location-wise teams", "Unified HR view"],
  },
];

const OfficeSolutions = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const previewRef = useRef(null);

  useEffect(() => {
    if (
      isPaused ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const activeFeature = features[activeIndex];
  const ActiveIcon = activeFeature.icon;
  const progressPercent = ((activeIndex + 1) / features.length) * 100;

  const handleCardClick = (index) => {
    setActiveIndex(index);

    // On mobile, smoothly center the Dark Spotlight card if it has scrolled out of view
    if (
      typeof window !== "undefined" &&
      window.innerWidth < 1024 &&
      previewRef.current
    ) {
      const rect = previewRef.current.getBoundingClientRect();
      const isFullyVisible =
        rect.top >= 72 && rect.bottom <= window.innerHeight - 16;

      if (!isFullyVisible) {
        previewRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + features.length) % features.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % features.length);
  };

  return (
    <section className="overflow-x-hidden bg-[#F7FAFC] py-14 lg:py-16">
      <div className="container-custom">
        {/* Centered Header */}
        <div className="mx-auto mb-9 max-w-3xl text-center lg:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
            Office Workforce
          </span>

          <h2 className="mt-3.5 text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
            Manage Your Office Workforce{" "}
            <span className="text-[#0CA6B7]">Smarter</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#536B89] sm:text-base sm:leading-7">
            Bring employee records, attendance, payroll and daily HR activities
            together with a centralized workforce management solution.
          </p>
        </div>

        {/* Interactive Split Office Hub */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6"
        >
          {/* Left: Dark Ocean-Teal Live Spotlight */}
          <div
            ref={previewRef}
            className="flex min-w-0 w-full scroll-mt-24 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-5 shadow-xl shadow-slate-300/40 sm:p-6"
          >
            <div>
              {/* Top Meta + Controls */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14C8D8]/35 bg-[#10B8C9]/15 px-3 py-1 text-xs font-semibold text-[#7CE7F2]">
                  {activeFeature.number} / 0{features.length} &middot;{" "}
                  {activeFeature.tag}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous office feature"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#14C8D8] hover:bg-[#0CA6B7]"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next office feature"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#14C8D8] hover:bg-[#0CA6B7]"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Active Feature Title & Copy */}
              <div className="mt-5 flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#10B8C9] text-white shadow-lg shadow-[#10B8C9]/30">
                  <ActiveIcon size={22} />
                </div>

                <h3 className="text-xl font-bold leading-snug">
                  <span className="text-white" style={{ color: "#FFFFFF" }}>
                    {activeFeature.title}
                  </span>
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#B7D5D9]">
                {activeFeature.description}
              </p>

              {/* Frosted Live Snapshot Card */}
              <div className="mt-4 rounded-2xl border border-[#14C8D8]/25 bg-white/[0.07] p-4 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                  {activeFeature.statLabel}
                </p>
                <p
                  className="mt-0.5 text-sm font-bold text-white sm:text-base"
                  style={{ color: "#FFFFFF" }}
                >
                  {activeFeature.statValue}
                </p>

                <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                  {activeFeature.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-center gap-2 text-xs font-medium text-[#D6ECEF]"
                    >
                      <CheckCircle2
                        size={13}
                        className="shrink-0 text-[#2DD4BF]"
                      />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#10B8C9] to-[#5EEAD4] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
              <span className="text-xs text-[#9BC0C6]">
                Office HR Operations
              </span>

              <a
                href="/book-a-demo"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B8C9] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#10B8C9]/25 transition hover:bg-[#0CA6B7]"
              >
                Book a Demo
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Right: 2-per-row on BOTH Mobile & Desktop */}
          <div className="grid min-w-0 w-full grid-cols-2 gap-2.5 sm:gap-3.5">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={feature.title}
                  type="button"
                  onClick={() => handleCardClick(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`group flex min-w-0 w-full flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-200 sm:p-4.5 ${
                    isActive
                      ? "border-[#0CA6B7] bg-white shadow-lg shadow-[#0CA6B7]/10 ring-1 ring-[#0CA6B7]/15"
                      : "border-[#E5EAF0] bg-white hover:-translate-y-0.5 hover:border-[#BCE9EC] hover:shadow-md"
                  }`}
                >
                  <div className="min-w-0 w-full">
                    <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors sm:h-10 sm:w-10 sm:rounded-xl ${
                          isActive
                            ? "bg-[#0CA6B7] text-white"
                            : `${feature.iconBg} ${feature.iconText}`
                        }`}
                      >
                        <Icon size={16} className="sm:h-[19px] sm:w-[19px]" />
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:px-2.5 sm:text-[10px] ${
                          isActive
                            ? "bg-[#EAF9FA] text-[#0CA6B7]"
                            : "bg-[#F8FAFC] text-[#8493A7]"
                        }`}
                      >
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="mt-2.5 break-words text-[13px] font-bold leading-snug text-[#111827] sm:mt-3 sm:text-base">
                      {feature.title}
                    </h3>

                    <p className="mt-1 break-words text-[11px] leading-4 text-[#536B89] sm:text-xs sm:leading-5">
                      {feature.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeSolutions;