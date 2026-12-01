import { useState } from "react";
import {
  MapPin,
  Navigation,
  Globe2,
  Building2,
  Route,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Users,
} from "lucide-react";

const trackingFeatures = [
  "Geo-fencing support",
  "Location-based attendance",
  "Multiple office locations",
  "Field employee activity records",
  "Remote workforce visibility",
  "Travel and movement records",
];

const siteModes = {
  all: {
    label: "All Sites",
    offices: "04",
    fieldStaff: "56",
    statusTitle: "Multi-Site Geo-Fence Active",
    statusSub: "4 office hubs & active field routes synced (Demo)",
    highlight: "all",
  },
  office: {
    label: "Office HQ",
    offices: "04",
    fieldStaff: "32",
    statusTitle: "Office Perimeter Verified",
    statusSub: "Location-based check-in active at branch offices (Demo)",
    highlight: "office",
  },
  field: {
    label: "Field Zones",
    offices: "02",
    fieldStaff: "24",
    statusTitle: "Field Movement Tracked",
    statusSub: "Client visits & travel routes logged in real time (Demo)",
    highlight: "field",
  },
};

const WorkforceTracking = () => {
  const [activeMode, setActiveMode] = useState("all");
  const current = siteModes[activeMode];

  return (
    <section className="relative overflow-hidden bg-[#F7FAFC] py-14 lg:py-20">
      <div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Interactive Geo-Fence Radar Console */}
          <div className="min-w-0 w-full rounded-3xl border border-[#E5EAF0] bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-6">
            {/* Header + Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                  <MapPin size={21} />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-[#111827] sm:text-lg">
                    Location Management
                  </h3>
                  <p className="truncate text-[11px] text-[#8493A7]">
                    Illustrative interface preview
                  </p>
                </div>
              </div>

              <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-1">
                {Object.entries(siteModes).map(([key, mode]) => {
                  const isActive = activeMode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveMode(key)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        isActive
                          ? "bg-[#0CA6B7] text-white"
                          : "text-[#536B89] hover:text-[#111827]"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dark Ocean-Teal Radar Map Canvas */}
            <div className="relative mt-4 flex h-60 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] sm:h-64">
              {/* Subtle Radar Grid */}
              <div className="pointer-events-none absolute inset-0 opacity-20">
                <div className="absolute left-1/4 top-0 h-full w-px bg-[#9BC0C6]" />
                <div className="absolute left-2/4 top-0 h-full w-px bg-[#9BC0C6]" />
                <div className="absolute left-3/4 top-0 h-full w-px bg-[#9BC0C6]" />
                <div className="absolute top-1/4 h-px w-full bg-[#9BC0C6]" />
                <div className="absolute top-2/4 h-px w-full bg-[#9BC0C6]" />
                <div className="absolute top-3/4 h-px w-full bg-[#9BC0C6]" />
              </div>

              {/* Dashed SVG Travel Routes */}
              <svg
                viewBox="0 0 360 220"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M72 64 C115 80, 145 96, 180 110"
                  stroke="#5EEAD4"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  opacity={current.highlight === "field" ? "0.35" : "0.85"}
                />
                <path
                  d="M180 110 C215 92, 245 86, 282 78"
                  stroke="#14C8D8"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  opacity={current.highlight === "office" ? "0.35" : "0.9"}
                />
                <path
                  d="M180 110 C205 142, 232 160, 260 172"
                  stroke="#34D399"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  opacity={current.highlight === "office" ? "0.35" : "0.9"}
                />
              </svg>

              {/* Concentric Geo-Fence Radar Rings */}
              <div
                className={`absolute h-44 w-44 rounded-full border-2 border-dashed transition-all duration-300 ${
                  current.highlight === "office"
                    ? "scale-110 border-[#5EEAD4]/70 bg-[#10B8C9]/10"
                    : "border-[#14C8D8]/35 bg-[#10B8C9]/5"
                }`}
              />
              <div className="absolute h-28 w-28 rounded-full border border-[#5EEAD4]/35 bg-[#10B8C9]/10" />

              {/* Center Office HQ Hub */}
              <button
                type="button"
                onClick={() => setActiveMode("office")}
                aria-label="Focus Office HQ"
                className="relative z-10 flex h-13 w-13 items-center justify-center rounded-full bg-[#10B8C9] text-white shadow-xl shadow-[#10B8C9]/40 ring-4 ring-white/15 transition hover:scale-105"
              >
                <Building2 size={24} />
              </button>

              {/* Branch Pin */}
              <button
                type="button"
                onClick={() => setActiveMode("office")}
                aria-label="Focus Branch Office"
                className={`absolute left-[17%] top-[24%] z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0CA6B7] shadow-lg transition hover:scale-110 ${
                  current.highlight === "field" ? "opacity-55" : "opacity-100"
                }`}
              >
                <MapPin size={17} />
              </button>

              {/* Field Pin 1 */}
              <button
                type="button"
                onClick={() => setActiveMode("field")}
                aria-label="Focus Field Team"
                className={`absolute right-[18%] top-[28%] z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1688B5] shadow-lg transition hover:scale-110 ${
                  current.highlight === "office" ? "opacity-55" : "opacity-100"
                }`}
              >
                <Route size={17} />
              </button>

              {/* Field Pin 2 (Navigation) */}
              <button
                type="button"
                onClick={() => setActiveMode("field")}
                aria-label="Focus Active Field Route"
                className={`absolute bottom-[18%] right-[24%] z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600 shadow-lg transition hover:scale-110 ${
                  current.highlight === "office" ? "opacity-55" : "opacity-100"
                }`}
              >
                <Navigation size={17} />
              </button>

              {/* Top-Left Live Status Pill */}
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
                <span style={{ color: "#FFFFFF" }}>Demo Location View</span>
              </div>

              {/* Bottom Status Overlay */}
              <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#042429]/85 px-3.5 py-2 backdrop-blur-sm">
                <p
                  className="truncate text-xs font-bold text-white"
                  style={{ color: "#FFFFFF" }}
                >
                  {current.statusTitle}
                </p>
                <p className="truncate text-[11px] text-[#9BC0C6]">
                  {current.statusSub}
                </p>
              </div>
            </div>

            {/* Bottom Location Stats */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0CA6B7] shadow-xs">
                  <Building2 size={19} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[11px] text-[#8493A7]">
                    Office Locations
                  </p>
                  <h4 className="text-xl font-extrabold text-[#111827]">
                    {current.offices}
                  </h4>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1688B5] shadow-xs">
                  <Users size={19} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[11px] text-[#8493A7]">
                    Field Employees
                  </p>
                  <h4 className="text-xl font-extrabold text-[#111827]">
                    {current.fieldStaff}
                  </h4>
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-center text-[10px] text-[#8493A7]">
              Location illustration and figures are demo content only.
            </p>
          </div>

          {/* Right Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              Workforce Tracking
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Stay Connected With
              <span className="block text-[#0CA6B7]">
                Your Distributed Workforce
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base">
              Organize field workforce activities and location-based
              attendance. Manage multiple office locations and maintain better
              visibility into remote and field employee operations.
            </p>

            {/* 2-Column Tracking Capabilities */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {trackingFeatures.map((item) => (
                <div
                  key={item}
                  className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 transition hover:border-[#BCE9EC]"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-xs font-semibold text-[#334155] sm:text-[13px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Highlight Cards */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-3.5 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                  <Globe2 size={20} />
                </div>
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-bold text-[#111827]">
                    Multiple Locations
                  </h4>
                  <p className="truncate text-xs text-[#8493A7]">
                    Office management
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5EAF0] bg-white p-3.5 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#1688B5]">
                  <Smartphone size={20} />
                </div>
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-bold text-[#111827]">
                    Field Teams
                  </h4>
                  <p className="truncate text-xs text-[#8493A7]">
                    Workforce activities
                  </p>
                </div>
              </div>
            </div>

            <a
              href="/book-a-demo"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
            >
              Explore Tracking Features
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkforceTracking;