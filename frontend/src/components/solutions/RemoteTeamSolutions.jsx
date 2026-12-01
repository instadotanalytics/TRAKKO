import { useRef, useState } from "react";
import {
  Laptop,
  Users,
  Clock,
  CalendarCheck,
  FileText,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Laptop,
    title: "Remote Employee Management",
    description: "Maintain employee information for teams working remotely.",
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Organize employee details and team responsibilities.",
  },
  {
    icon: Clock,
    title: "Timesheet Tracking",
    description: "Maintain daily, weekly and monthly timesheet records.",
  },
  {
    icon: CalendarCheck,
    title: "Leave Management",
    description: "Manage employee leave requests and related records.",
  },
  {
    icon: FileText,
    title: "Employee Requests",
    description: "Organize employee requests and HR-related communication.",
  },
  {
    icon: BarChart3,
    title: "Activity Reports",
    description: "Review workforce activities and reports in one place.",
  },
];

const workspaceRows = [
  { label: "Employee Information", icon: Users, featureIndex: 0 },
  { label: "Timesheets", icon: Clock, featureIndex: 2 },
  { label: "Leave Requests", icon: CalendarCheck, featureIndex: 3 },
  { label: "Reports", icon: BarChart3, featureIndex: 5 },
];

const RemoteTeamSolutions = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const previewRef = useRef(null);

  const activeFeature = features[activeIndex];
  const ActiveIcon = activeFeature.icon;
  const progressPercent = ((activeIndex + 1) / features.length) * 100;

  const handleCardClick = (index) => {
    setActiveIndex(index);

    // On mobile, smoothly center the workspace window if it has scrolled out of view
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
    <section className="section-padding overflow-x-hidden bg-white">
      <div className="container-custom">
        {/* Centered Header */}
        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-[#F2FCFD] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
            Remote Workforce
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
            Manage Remote Teams From One Place
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536B89] sm:mt-4 sm:text-base sm:leading-7">
            Keep your remote workforce connected with centralized employee
            management, timesheets, leave requests and workforce reports.
          </p>
        </div>

        {/* Equal-Height Split on Desktop */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Cloud Workspace Window Preview */}
          <div
            ref={previewRef}
            className="flex min-w-0 scroll-mt-24 flex-col lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5EAF0] bg-[#F7FAFC] p-4 sm:p-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm">
                {/* Browser / App Window Top Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[#E5EAF0] bg-[#F8FAFC] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0CA6B7]/70" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#0CA6B7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
                    Live View
                  </span>
                </div>

                {/* Window Content */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0CA6B7] to-[#0891A0] text-white shadow-sm shadow-[#0CA6B7]/25">
                        <Laptop size={20} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="break-words text-base font-bold text-[#111827] sm:text-lg">
                          Remote Team Workspace
                        </h3>
                        <p className="text-[11px] font-medium text-[#0CA6B7]">
                          Centralized Team Portal
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#536B89] sm:text-[13px]">
                      Keep employee information, timesheets, leave requests and
                      team activities organized.
                    </p>

                    {/* Active Feature Spotlight Strip */}
                    <div className="mt-3.5 rounded-xl border border-[#0CA6B7]/35 bg-[#F2FCFD] p-3 transition-all duration-300">
                      <div className="flex items-start gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0CA6B7] text-white">
                          <ActiveIcon size={16} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                            Active Module
                          </p>
                          <p className="mt-0.5 break-words text-xs font-bold text-[#111827] sm:text-sm">
                            {activeFeature.title}
                          </p>
                          <p className="mt-0.5 break-words text-[11px] leading-4 text-[#536B89]">
                            {activeFeature.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#DCEFF2]">
                        <div
                          className="h-full rounded-full bg-[#0CA6B7] transition-all duration-300"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Workspace Rows */}
                  <div className="space-y-2">
                    {workspaceRows.map((row) => {
                      const RowIcon = row.icon;
                      const isLinked = activeIndex === row.featureIndex;

                      return (
                        <button
                          key={row.label}
                          type="button"
                          onClick={() => setActiveIndex(row.featureIndex)}
                          className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                            isLinked
                              ? "border-[#0CA6B7] bg-[#EAF9FA] text-[#0CA6B7] shadow-2xs"
                              : "border-[#E5EAF0] bg-[#F7FAFC]/80 text-[#111827] hover:border-[#0CA6B7]/40 hover:bg-[#F2FCFD]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <RowIcon
                              size={16}
                              className="shrink-0 text-[#0CA6B7]"
                            />
                            <span className="break-words text-xs font-semibold sm:text-sm">
                              {row.label}
                            </span>
                          </div>
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                              isLinked ? "bg-[#0CA6B7]" : "bg-[#CBD5E1]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="mt-3 px-1 text-xs text-[#536B89]">
                Illustrative interface preview.
              </p>
            </div>
          </div>

          {/* Right: 2-per-row Interactive Feature Cards (Mobile & Desktop) */}
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <div className="grid h-full grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-fr">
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
                    className={`group relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0CA6B7] active:scale-[0.99] sm:p-4 ${
                      isActive
                        ? "border-[#0CA6B7] bg-gradient-to-b from-white to-[#F2FCFD] shadow-[0_12px_26px_-12px_rgba(12,166,183,0.25)] ring-1 ring-[#0CA6B7]/15"
                        : "border-[#E5EAF0] bg-white hover:-translate-y-0.5 hover:border-[#0CA6B7]/45 hover:shadow-md"
                    }`}
                  >
                    {/* Top active accent line */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0CA6B7] to-cyan-400 transition-opacity duration-200 ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-60"
                      }`}
                    />

                    <div className="min-w-0 w-full">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 sm:h-10 sm:w-10 ${
                            isActive
                              ? "bg-[#0CA6B7] text-white shadow-sm shadow-[#0CA6B7]/25"
                              : "bg-cyan-50 text-[#0CA6B7] ring-1 ring-[#0CA6B7]/15 group-hover:bg-[#0CA6B7]/15"
                          }`}
                        >
                          <Icon size={18} />
                        </div>

                        <span
                          className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                            isActive
                              ? "bg-[#0CA6B7]"
                              : "bg-[#E5EAF0] group-hover:bg-[#0CA6B7]/50"
                          }`}
                        />
                      </div>

                      <h3
                        className={`mt-3 break-words text-[13px] font-bold leading-snug transition-colors sm:text-[15px] ${
                          isActive
                            ? "text-[#0CA6B7]"
                            : "text-[#111827] group-hover:text-[#0CA6B7]"
                        }`}
                      >
                        {feature.title}
                      </h3>

                      <p className="mt-1.5 break-words text-[11px] leading-4 text-[#536B89] sm:text-xs sm:leading-5">
                        {feature.description}
                      </p>
                    </div>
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

export default RemoteTeamSolutions;