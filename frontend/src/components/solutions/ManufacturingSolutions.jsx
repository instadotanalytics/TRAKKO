import { useRef, useState } from "react";
import {
  Factory,
  Users,
  Clock,
  CalendarCheck,
  ClipboardList,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "Workforce Organization",
    description:
      "Organize employees across manufacturing units and departments.",
  },
  {
    icon: Users,
    title: "Employee Records",
    description: "Maintain employee profiles and workforce information.",
  },
  {
    icon: Clock,
    title: "Shift Management",
    description: "Manage employee shifts, working hours and overtime.",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Management",
    description: "Keep attendance records organized for different teams.",
  },
  {
    icon: ClipboardList,
    title: "Daily Timesheets",
    description: "Track daily, weekly and monthly employee timesheets.",
  },
  {
    icon: BarChart3,
    title: "Workforce Reporting",
    description: "Review employee attendance and working information.",
  },
];

const previewModules = [
  { label: "Shifts", icon: Clock, featureIndex: 2 },
  { label: "Attendance", icon: CalendarCheck, featureIndex: 3 },
  { label: "Timesheets", icon: ClipboardList, featureIndex: 4 },
  { label: "Reports", icon: BarChart3, featureIndex: 5 },
];

const ManufacturingSolutions = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const previewRef = useRef(null);

  const activeFeature = features[activeIndex];
  const ActiveIcon = activeFeature.icon;
  const progressPercent = ((activeIndex + 1) / features.length) * 100;

  const handleCardClick = (index) => {
    setActiveIndex(index);

    // On mobile, if the Manufacturing Team card is partially or fully off-screen,
    // smoothly center it so the user immediately sees the updated preview.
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

  return (
    <section className="section-padding relative overflow-x-hidden bg-white">
      <div className="container-custom">
        {/* Centered Header (Mobile & Desktop) */}
        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0CA6B7]/25 bg-[#0CA6B7]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0CA6B7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
            Manufacturing Workforce
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
            Organize Your Manufacturing Workforce
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#536B89] sm:text-base">
            Keep employee records, shift schedules, attendance and working hours
            organized to support your manufacturing workforce.
          </p>
        </div>

        {/* Equal-Height Split on Desktop */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Dark Showcase Card */}
          <div
            ref={previewRef}
            className="flex min-w-0 scroll-mt-24 flex-col lg:col-span-5"
          >
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#111827] via-[#162033] to-[#0F172A] p-4 text-white shadow-xl shadow-slate-900/10 sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#0CA6B7]/20 blur-3xl"
              />

              <div className="relative flex h-full flex-col justify-between gap-4">
                {/* Top Info */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/30">
                        <Factory size={20} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="break-words text-base font-bold leading-tight text-white sm:text-lg">
                          Manufacturing Team
                        </h3>
                        <p className="mt-0.5 text-[11px] text-cyan-300">
                          Unified Workforce View
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg border border-[#0CA6B7]/40 bg-[#0CA6B7]/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200">
                      0{activeIndex + 1} / 0{features.length}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-5 text-slate-300">
                    A centralized view of workforce activities, employee shifts
                    and attendance records.
                  </p>

                  {/* Highlighted Active Feature Box */}
                  <div className="mt-3 rounded-xl border border-[#0CA6B7]/50 bg-[#0CA6B7]/15 p-3 ring-1 ring-[#0CA6B7]/25 transition-all duration-300">
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0CA6B7] text-white shadow-sm">
                        <ActiveIcon size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                          Active Module • 0{activeIndex + 1}
                        </span>
                        <p className="mt-0.5 break-words text-xs font-bold text-white sm:text-sm">
                          {activeFeature.title}
                        </p>
                        <p className="mt-0.5 break-words text-[11px] leading-4 text-slate-200">
                          {activeFeature.description}
                        </p>
                      </div>
                    </div>

                    {/* Smooth Progress Bar */}
                    <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0CA6B7] to-cyan-300 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick 01-06 Switcher + 2x2 Module Tiles */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-1.5">
                    {features.map((item, idx) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Preview ${item.title}`}
                        className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-all ${
                          idx === activeIndex
                            ? "bg-[#0CA6B7] text-white shadow-sm shadow-[#0CA6B7]/40"
                            : "bg-white/10 text-slate-300 hover:bg-white/20"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {previewModules.map((item) => {
                      const TileIcon = item.icon;
                      const isLinked = activeIndex === item.featureIndex;

                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setActiveIndex(item.featureIndex)}
                          className={`flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                            isLinked
                              ? "border-[#0CA6B7] bg-[#0CA6B7]/25 shadow-sm"
                              : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <TileIcon
                              size={15}
                              className={`shrink-0 ${
                                isLinked ? "text-cyan-300" : "text-[#0CA6B7]"
                              }`}
                            />
                            <span className="break-words text-xs font-semibold text-white">
                              {item.label}
                            </span>
                          </div>
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isLinked ? "bg-cyan-300" : "bg-white/20"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 text-[11px] text-slate-400">
                    Illustrative interface preview.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Compact 2x3 Feature Cards */}
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <div className="grid h-full grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:auto-rows-fr">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={feature.title}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => handleCardClick(index)}
                    className={`group relative flex h-full w-full min-w-0 flex-col justify-center overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0CA6B7] ${
                      isActive
                        ? "border-[#0CA6B7] bg-white shadow-[0_10px_24px_-12px_rgba(12,166,183,0.28)]"
                        : "border-[#E5EAF0] bg-[#F7FAFC] hover:border-[#0CA6B7]/40 hover:bg-white"
                    }`}
                  >
                    {/* Top active accent bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#0CA6B7] to-cyan-400 transition-opacity duration-200 ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-60"
                      }`}
                    />

                    {/* Compact Horizontal Header Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                            isActive
                              ? "bg-[#0CA6B7] text-white shadow-sm shadow-[#0CA6B7]/25"
                              : "bg-white text-[#0CA6B7] ring-1 ring-[#E5EAF0] group-hover:bg-[#0CA6B7]/10"
                          }`}
                        >
                          <Icon size={17} />
                        </div>

                        <h3
                          className={`min-w-0 break-words text-sm font-bold leading-snug transition-colors ${
                            isActive
                              ? "text-[#0CA6B7]"
                              : "text-[#111827] group-hover:text-[#0CA6B7]"
                          }`}
                        >
                          {feature.title}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                          isActive
                            ? "bg-[#0CA6B7]/10 text-[#0CA6B7]"
                            : "bg-white text-[#536B89] ring-1 ring-[#E5EAF0]"
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-2 break-words text-xs leading-5 text-[#536B89]">
                      {feature.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingSolutions;