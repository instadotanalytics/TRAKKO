import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  CalendarCheck,
  Wallet,
  MapPin,
  FileText,
  Clock,
} from "lucide-react";

const platformModules = [
  {
    id: "employees",
    icon: Users,
    title: "Employees",
    subtitle: "Employee profiles and records",
  },
  {
    id: "attendance",
    icon: CalendarCheck,
    title: "Attendance",
    subtitle: "Attendance and shifts",
  },
  {
    id: "payroll",
    icon: Wallet,
    title: "Payroll",
    subtitle: "Salary and payslips",
  },
  {
    id: "tracking",
    icon: MapPin,
    title: "Tracking",
    subtitle: "Location-based activities",
  },
];

const ModuleCanvas = ({ id }) => {
  if (id === "employees") {
    return (
      <div className="flex h-full flex-col justify-between space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
              Centralized Directory
            </p>
            <h4 className="mt-1 text-lg font-extrabold text-[#111827]">
              248 Active Profiles
            </h4>
          </div>
          <span className="rounded-full bg-[#EAF9FA] px-3 py-1 text-xs font-bold text-[#0CA6B7]">
            08 Depts
          </span>
        </div>

        <div className="space-y-3.5 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 sm:p-5">
          {[
            { dept: "Operations & Field", count: "96 Staff", width: "86%" },
            { dept: "Sales & Marketing", count: "64 Staff", width: "68%" },
            { dept: "HR & Finance", count: "44 Staff", width: "52%" },
          ].map((row) => (
            <div key={row.dept}>
              <div className="flex justify-between text-xs font-semibold text-[#334155] sm:text-[13px]">
                <span>{row.dept}</span>
                <span className="text-[#0CA6B7]">{row.count}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E5EAF0]">
                <div
                  className="h-full rounded-full bg-[#0CA6B7]"
                  style={{ width: row.width }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {["Profiles & Docs", "Departments", "Roles & History"].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#536B89]"
            >
              <FileText size={13} className="text-[#0CA6B7]" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (id === "attendance") {
    const bars = [
      { day: "Mon", h: "78%" },
      { day: "Tue", h: "92%" },
      { day: "Wed", h: "70%" },
      { day: "Thu", h: "88%" },
      { day: "Fri", h: "95%" },
    ];
    return (
      <div className="flex h-full flex-col justify-between space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
              Attendance &amp; Shifts
            </p>
            <h4 className="mt-1 text-lg font-extrabold text-[#111827]">
              87% Daily Attendance
            </h4>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
            <Clock size={12} /> Live Logs
          </span>
        </div>

        <div className="rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 sm:p-5">
          <div className="flex h-32 items-end justify-between gap-3">
            {bars.map((b) => (
              <div
                key={b.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
              >
                <div className="flex h-full w-full items-end">
                  <div
                    className="w-full rounded-t-lg bg-[#0CA6B7]"
                    style={{ height: b.h }}
                  />
                </div>
                <span className="text-xs font-semibold text-[#8493A7]">
                  {b.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {["Check-In / Out", "Shift Schedules", "Leave Sync"].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#536B89]"
            >
              <CheckCircle2 size={13} className="text-[#0CA6B7]" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (id === "payroll") {
    return (
      <div className="flex h-full flex-col justify-between space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
              Salary &amp; Payslips
            </p>
            <h4 className="mt-1 text-lg font-extrabold text-[#111827]">
              Payroll Ready
            </h4>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
            100% Synced
          </span>
        </div>

        <div className="space-y-2.5">
          {[
            { label: "Salary Processing", status: "Completed" },
            { label: "Employee Payslips", status: "248 Ready" },
            { label: "PF & ESIC Records", status: "Organized" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-4 py-3"
            >
              <span className="flex items-center gap-2.5 text-[13px] font-bold text-[#111827]">
                <CheckCircle2 size={15} className="text-[#0CA6B7]" />
                {item.label}
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#0CA6B7] ring-1 ring-[#E5EAF0]">
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[#F0FBFC] px-4 py-2.5 text-xs font-bold text-[#0B7A87]">
          <span>Attendance &amp; Leave Synced</span>
          <span>248 / 248</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
            Field Visibility
          </p>
          <h4 className="mt-1 text-lg font-extrabold text-[#111827]">
            Multi-Site Geo-Fencing
          </h4>
        </div>
        <span className="rounded-full bg-[#EAF9FA] px-3 py-1 text-xs font-bold text-[#0CA6B7]">
          Verified
        </span>
      </div>

      {/* Stylized Geo-Fence Map Visual */}
      <div className="relative h-36 overflow-hidden rounded-2xl border border-[#CBEFF2] bg-[#F0FBFC] p-3">
        <svg
          viewBox="0 0 260 110"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 28H260M0 60H260M0 90H260M65 0V110M135 0V110M205 0V110"
            stroke="#D6F1F4"
            strokeWidth="1"
          />
          <path
            d="M52 70 C95 26, 155 82, 204 42"
            stroke="#0CA6B7"
            strokeWidth="2.4"
            strokeDasharray="5 4"
          />
          <circle cx="52" cy="70" r="20" fill="#0CA6B7" fillOpacity="0.14" />
          <circle
            cx="52"
            cy="70"
            r="6.5"
            fill="#0CA6B7"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <circle cx="204" cy="42" r="20" fill="#0CA6B7" fillOpacity="0.14" />
          <circle
            cx="204"
            cy="42"
            r="6.5"
            fill="#0CA6B7"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>

        <span className="absolute bottom-3 left-3.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#111827] shadow-xs">
          Office HQ
        </span>
        <span className="absolute right-3.5 top-3 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#0CA6B7] shadow-xs">
          Field Site
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Geo-Fencing", "Field Visits", "Multi-Location"].map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#536B89]"
          >
            <MapPin size={13} className="text-[#0CA6B7]" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const FeaturesHero = () => {
  const [selectedId, setSelectedId] = useState("employees");
  const [isPaused, setIsPaused] = useState(false);

  const features = [
    "Employee Management",
    "Attendance & Geo-Fencing",
    "Payroll Management",
    "Workforce Reports",
  ];

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = platformModules.findIndex((m) => m.id === prev);
        return platformModules[(idx + 1) % platformModules.length].id;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [selectedId, isPaused]);

  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-9 sm:pb-16 sm:pt-10 lg:pb-18 lg:pt-8">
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
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          {/* Left Content */}
          <div className="min-w-0 w-full">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              TRAKKO Features
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
              Powerful Tools for
              <span className="relative block w-fit text-[#0CA6B7]">
                Smarter Workforce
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
              Management
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#536B89] sm:text-base sm:leading-8">
              Manage employees, attendance, payroll, leave, expenses, field
              teams and workforce reports with one centralized HRMS and
              workforce management platform.
            </p>

            {/* Feature Highlights: 1 per row on Mobile, 2 per row on Desktop */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-4 py-2.5 sm:py-3"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-sm font-semibold text-[#334155]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons: Normal size, same row on Mobile & Desktop */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
              <a
                href="/book-a-demo"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0CA6B7] px-3 py-3.5 text-[13px] font-semibold text-white shadow-lg shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B] sm:gap-2 sm:px-7 sm:py-4 sm:text-sm"
              >
                Book a Free Demo
                <ArrowRight size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-[#DCE5ED] bg-white px-3 py-3.5 text-[13px] font-semibold text-[#111827] transition hover:border-[#0CA6B7] hover:bg-[#F0FBFC] hover:text-[#0CA6B7] sm:px-7 sm:py-4 sm:text-sm"
              >
                Talk to Our Team
              </a>
            </div>
          </div>

          {/* Right Feature Visual: Spacious Interactive Mini TRAKKO App Window */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative min-w-0 w-full"
          >
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-48 w-48 rounded-full bg-[#0CA6B7]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white shadow-2xl shadow-slate-200/70">
              {/* Mini Browser/App Chrome Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E5EAF0] bg-[#F8FAFC] px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                  </span>
                  <span className="truncate text-sm font-bold text-[#111827]">
                    Platform Overview
                  </span>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#CBEFF2] bg-[#F0FBFC] px-3 py-1 text-xs font-semibold text-[#0CA6B7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
                  Unified Suite
                </span>
              </div>

              {/* Mini App Body: Left Sidebar + Right Live Canvas */}
              <div className="grid sm:grid-cols-[210px_1fr]">
                {/* Sidebar Navigation */}
                <div className="grid grid-cols-2 gap-2 border-b border-[#E5EAF0] bg-[#F7FAFC] p-3.5 sm:grid-cols-1 sm:border-b-0 sm:border-r sm:p-4">
                  {platformModules.map((mod) => {
                    const Icon = mod.icon;
                    const isActive = mod.id === selectedId;

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedId(mod.id)}
                        onMouseEnter={() => setSelectedId(mod.id)}
                        aria-pressed={isActive}
                        className={`flex min-w-0 items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-all ${
                          isActive
                            ? "bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/20"
                            : "text-[#475569] hover:bg-white hover:text-[#111827]"
                        }`}
                      >
                        <Icon
                          size={18}
                          className={`shrink-0 ${
                            isActive ? "text-white" : "text-[#0CA6B7]"
                          }`}
                        />
                        <div className="min-w-0">
                          <span
                            className={`block truncate text-[13px] font-bold ${
                              isActive ? "text-white" : "text-[#111827]"
                            }`}
                            style={isActive ? { color: "#FFFFFF" } : undefined}
                          >
                            {mod.title}
                          </span>
                          <span
                            className={`hidden truncate text-[11px] sm:block ${
                              isActive ? "text-white/85" : "text-[#8493A7]"
                            }`}
                          >
                            {mod.subtitle}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Module Canvas */}
                <div className="min-h-[300px] min-w-0 p-5 sm:p-6">
                  <ModuleCanvas id={selectedId} />
                </div>
              </div>

              {/* Dark Ocean-Teal Footer Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#06343B] px-5 py-4 sm:px-6">
                <div>
                  <p
                    className="text-sm font-bold text-white"
                    style={{ color: "#FFFFFF" }}
                  >
                    Everything Connected in One Place
                  </p>
                  <p className="mt-0.5 text-xs text-[#9BC0C6]">
                    Centralized HR platform &middot; Illustrative demo data
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {platformModules.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setSelectedId(mod.id)}
                      aria-label={`Show ${mod.title}`}
                      className={`h-2 rounded-full transition-all ${
                        mod.id === selectedId
                          ? "w-6 bg-[#14C8D8]"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-center text-[11px] text-[#8493A7]">
              Illustrative platform preview. Not live application data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesHero;