import { useState } from "react";
import {
  MapPin,
  Navigation,
  Users,
  ClipboardList,
  BarChart3,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Location Tracking",
    description:
      "Get visibility into field team locations through supported tracking features.",
  },
  {
    icon: Navigation,
    title: "Geo-Fencing",
    description:
      "Configure location-based attendance boundaries for your workforce.",
  },
  {
    icon: Users,
    title: "Field Employee Management",
    description:
      "Manage field employees, their details and assigned responsibilities.",
  },
  {
    icon: ClipboardList,
    title: "Daily Activities",
    description:
      "Keep track of daily work activities and employee updates.",
  },
  {
    icon: BarChart3,
    title: "Performance Reports",
    description:
      "Review field team activities through organized reports.",
  },
  {
    icon: Smartphone,
    title: "Mobile Workforce",
    description:
      "Support workforce activities when employees work outside the office.",
  },
];

const activityViews = [
  {
    id: "location",
    step: "01",
    label: "Employee Location",
    badge: "Geo-Verified",
    headline: "Field Route & Site Visibility",
    subline: "Supported location check-ins across assigned field zones.",
    tags: ["Site A · Verified", "Route Synced", "Zone Active"],
  },
  {
    id: "activity",
    step: "02",
    label: "Daily Activity",
    badge: "Logged",
    headline: "Daily Field Visits & Updates",
    subline: "Structured activity logs and field task summaries in one place.",
    tags: ["Visit Recorded", "Notes Added", "Report Ready"],
  },
  {
    id: "attendance",
    step: "03",
    label: "Attendance Status",
    badge: "Checked In",
    headline: "Location-Based Attendance",
    subline: "Remote & field check-ins synced with daily attendance records.",
    tags: ["Shift Active", "Geo-Fence Match", "Hours Synced"],
  },
];

const FieldSalesSolutions = () => {
  const [selectedId, setSelectedId] = useState("location");
  const activeView =
    activityViews.find((v) => v.id === selectedId) || activityViews[0];

  return (
    <section className="relative overflow-hidden bg-white py-14 lg:py-20">
      <div
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              Field Sales Management
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Stay Connected With{" "}
              <span className="text-[#0CA6B7]">Your Field Team</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base">
              Manage field employees, monitor work activities and improve
              workforce visibility with tools designed for teams working outside
              the office.
            </p>

            {/* 2x3 Compact Feature Cards */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group flex min-w-0 items-start gap-3 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 transition-all duration-200 hover:border-[#BCE9EC] hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7] transition-colors group-hover:bg-[#0CA6B7] group-hover:text-white">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#111827]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#536B89]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Field Activity Console */}
          <div className="min-w-0 w-full">
            <div className="overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white shadow-2xl shadow-slate-200/70">
              {/* Dark Ocean-Teal Header */}
              <div className="bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                      Field Workforce
                    </p>
                    <h3 className="mt-0.5 text-xl font-bold">
                      <span className="text-white" style={{ color: "#FFFFFF" }}>
                        Team Activity
                      </span>
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10B8C9] text-white shadow-lg shadow-[#10B8C9]/30">
                    <MapPin size={22} />
                  </div>
                </div>

                {/* Live Mini Visual Snapshot */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-sm font-bold text-white"
                      style={{ color: "#FFFFFF" }}
                    >
                      {activeView.headline}
                    </span>
                    <span className="shrink-0 rounded-full bg-[#10B8C9]/25 px-2.5 py-0.5 text-[10px] font-bold text-[#5EEAD4]">
                      {activeView.badge}
                    </span>
                  </div>

                  <p className="mt-1 text-xs leading-5 text-[#B7D5D9]">
                    {activeView.subline}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeView.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#D6ECEF]"
                      >
                        <CheckCircle2 size={11} className="text-[#2DD4BF]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive 3-Step List */}
              <div className="space-y-2.5 p-5 sm:p-6">
                {activityViews.map((item) => {
                  const isActive = item.id === selectedId;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      onMouseEnter={() => setSelectedId(item.id)}
                      aria-pressed={isActive}
                      className={`flex w-full min-w-0 items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all ${
                        isActive
                          ? "border-[#0CA6B7] bg-[#F2FCFD] shadow-xs"
                          : "border-[#E5EAF0] bg-[#F8FAFC] hover:border-[#BCE9EC] hover:bg-white"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-[#0CA6B7] text-white"
                            : "bg-[#EAF9FA] text-[#0CA6B7]"
                        }`}
                      >
                        {item.step}
                      </div>

                      <span className="flex-1 truncate text-sm font-bold text-[#111827]">
                        {item.label}
                      </span>

                      <span
                        className={`text-[11px] font-semibold ${
                          isActive ? "text-[#0CA6B7]" : "text-[#8493A7]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Disclaimer Footer */}
              <div className="border-t border-[#E5EAF0] bg-[#F7FAFC] px-5 py-3.5 sm:px-6">
                <p className="text-[11px] leading-5 text-[#536B89]">
                  Illustrative feature preview. Tracking availability depends on
                  product configuration and permissions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FieldSalesSolutions;