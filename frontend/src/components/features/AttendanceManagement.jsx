import { useState } from "react";
import {
  CalendarCheck,
  Clock,
  MapPin,
  Fingerprint,
  Timer,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const attendanceFeatures = [
  "Employee check-in and check-out",
  "Daily attendance records",
  "Geo-fencing support",
  "Multiple office locations",
  "Late arrival and absence records",
  "Shift and overtime tracking",
];

const attendanceViews = {
  all: {
    label: "All Teams",
    rate: 87,
    stats: [
      { label: "Present", value: "216", color: "text-emerald-600", dot: "bg-emerald-500", pct: "72%" },
      { label: "Absent", value: "20", color: "text-rose-500", dot: "bg-rose-500", pct: "10%" },
      { label: "On Leave", value: "12", color: "text-amber-500", dot: "bg-amber-400", pct: "10%" },
      { label: "Late Arrival", value: "08", color: "text-sky-600", dot: "bg-sky-500", pct: "8%" },
    ],
    locationNote: "Support for office and field teams.",
  },
  office: {
    label: "Office HQ",
    rate: 89,
    stats: [
      { label: "Present", value: "142", color: "text-emerald-600", dot: "bg-emerald-500", pct: "76%" },
      { label: "Absent", value: "11", color: "text-rose-500", dot: "bg-rose-500", pct: "8%" },
      { label: "On Leave", value: "07", color: "text-amber-500", dot: "bg-amber-400", pct: "9%" },
      { label: "Late Arrival", value: "04", color: "text-sky-600", dot: "bg-sky-500", pct: "7%" },
    ],
    locationNote: "Indore HQ · Shift A & B active.",
  },
  field: {
    label: "Field Teams",
    rate: 84,
    stats: [
      { label: "Present", value: "74", color: "text-emerald-600", dot: "bg-emerald-500", pct: "68%" },
      { label: "Absent", value: "09", color: "text-rose-500", dot: "bg-rose-500", pct: "12%" },
      { label: "On Leave", value: "05", color: "text-amber-500", dot: "bg-amber-400", pct: "11%" },
      { label: "Late Arrival", value: "04", color: "text-sky-600", dot: "bg-sky-500", pct: "9%" },
    ],
    locationNote: "Geo-fenced client & site check-ins.",
  },
};

const AttendanceManagement = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [checkedIn, setCheckedIn] = useState(false);

  const currentView = attendanceViews[activeTab];

  return (
    <section className="bg-[#F7FAFC] py-14 lg:py-20">
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Left Interactive Visual Console */}
          <div className="order-2 rounded-3xl border border-[#E5EAF0] bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-6 lg:order-1">
            {/* Console Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                  <CalendarCheck size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827] sm:text-lg">
                    Attendance Overview
                  </h3>
                  <p className="text-[11px] text-[#8493A7]">
                    Illustrative demo data
                  </p>
                </div>
              </div>

              {/* Interactive Location Filter Tabs */}
              <div className="inline-flex rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-1">
                {Object.entries(attendanceViews).map(([key, view]) => {
                  const isActive = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        isActive
                          ? "bg-[#0CA6B7] text-white shadow-xs"
                          : "text-[#536B89] hover:text-[#111827]"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 KPI Tiles */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {currentView.stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5 transition hover:border-[#BCE9EC] hover:bg-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                    <p className="text-[11px] font-medium text-[#8493A7]">
                      {item.label}
                    </p>
                  </div>
                  <h4 className={`mt-1.5 text-xl font-extrabold ${item.color}`}>
                    {item.value}
                  </h4>
                </div>
              ))}
            </div>

            {/* Attendance Rate + Multi-Segment Breakdown */}
            <div className="mt-4 rounded-2xl border border-[#E5EAF0] bg-[#FBFDFE] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">
                    Attendance Rate
                  </h4>
                  <p className="text-[11px] text-[#8493A7]">
                    Illustrative attendance percentage
                  </p>
                </div>
                <span className="rounded-full bg-[#EAF9FA] px-3 py-1 text-sm font-extrabold text-[#0CA6B7]">
                  {currentView.rate}%
                </span>
              </div>

              <div className="mt-3 flex h-2.5 w-full gap-1 overflow-hidden rounded-full bg-[#E5EAF0] p-0.5">
                {currentView.stats.map((item) => (
                  <div
                    key={item.label}
                    className={`h-full rounded-full transition-all duration-500 ${item.dot}`}
                    style={{ width: item.pct }}
                    title={`${item.label}: ${item.value}`}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Location Check-In Strip */}
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#CBEFF2] bg-[#F0FBFC] p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0CA6B7] shadow-xs">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">
                    Location-Based Attendance
                  </h4>
                  <p className="text-xs text-[#536B89]">
                    {checkedIn
                      ? "09:02 AM · Geo-fence verified (Demo)"
                      : currentView.locationNote}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCheckedIn((prev) => !prev)}
                className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  checkedIn
                    ? "bg-emerald-600 text-white"
                    : "bg-[#0CA6B7] text-white hover:bg-[#098C9B]"
                }`}
              >
                <Clock size={13} />
                {checkedIn ? "Checked In ✓" : "Test Check-In"}
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Attendance Management
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              Track Attendance{" "}
              <span className="text-[#0CA6B7]">With Better Visibility</span>
            </h2>

            <p className="mt-3.5 text-sm leading-7 text-[#536B89] sm:text-base">
              Organize employee attendance, working hours, shifts and check-in
              records. Get better visibility into daily workforce attendance
              across office and field teams.
            </p>

            {/* Compact 2-Column Features Checklist */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {attendanceFeatures.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5"
                >
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-xs font-semibold text-[#334155] sm:text-[13px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Compact Feature Highlights */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-[#E5EAF0] bg-white p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7]">
                  <Fingerprint size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">Check-in</h4>
                  <p className="text-xs text-[#8493A7]">Attendance records</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5EAF0] bg-white p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#1688B5]">
                  <Timer size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">
                    Working Hours
                  </h4>
                  <p className="text-xs text-[#8493A7]">Time management</p>
                </div>
              </div>
            </div>

            <a
              href="/book-a-demo"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
            >
              See Attendance Features
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AttendanceManagement;