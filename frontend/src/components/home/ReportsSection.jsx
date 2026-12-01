import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Check,
  Clock3,
  Download,
  FileSpreadsheet,
  Pause,
  Play,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

/* ---------- Timeline ---------- */

const SCENE = 7; // seconds per report scene
const TOTAL = SCENE * 4;
const TICK = 0.1;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fmt = (s) => `0:${String(Math.floor(s)).padStart(2, "0")}`;
const show = (on) =>
  `transition-all duration-500 ${
    on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
  }`;
// cursor: 0 hidden, 1 approaching, 2 on target
const ptrPhase = (lt, clickAt) =>
  lt < clickAt - 1.6 ? 0 : lt < clickAt - 0.9 ? 1 : 2;

/* ---------- Small pieces ---------- */

const Pointer = ({ phase, pressed }) => (
  <span
    className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-5 w-5 transition-all duration-[900ms] ease-out"
    style={{
      transform: phase === 2 ? "translate(6px, 6px)" : "translate(85px, 65px)",
      opacity: phase === 0 ? 0 : 1,
    }}
  >
    {pressed && (
      <span className="tk-click absolute -left-1.5 -top-1.5 h-4 w-4 rounded-full border-2 border-[#0CA6B7]" />
    )}
    <svg viewBox="0 0 20 20" className="h-5 w-5 drop-shadow">
      <path
        d="M3 2l12 7-5 1.5L7.5 16z"
        fill="#111827"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

const Chip = ({ tone = "teal", children }) => {
  const tones = {
    teal: "bg-[#E6F7F9] text-[#0B7A87]",
    green: "bg-green-50 text-green-600",
    gray: "bg-[#F1F5F9] text-[#536B89]",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

/* ---------- Report Scenes ---------- */

const departments = [
  { name: "Operations & Logistics", count: 82, pct: 84, at: 2.3 },
  { name: "Sales & Field Team", count: 64, pct: 68, at: 2.8 },
  { name: "Engineering & Product", count: 54, pct: 58, at: 3.3 },
  { name: "HR, Accounts & Admin", count: 48, pct: 50, at: 3.8 },
];

const SceneEmployees = ({ lt }) => {
  const click = 1.9;
  const filtered = lt >= click + 0.2;
  const countUp = Math.round(248 * ease(clamp((lt - 0.2) / 1.1)));

  return (
    <div className="mx-auto w-full max-w-[520px] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-[#111827]">
            Employee Directory
          </p>
          <Chip tone="teal">{countUp} active</Chip>
        </div>

        <span className="relative">
          <span
            className={`block rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all ${
              filtered
                ? "border-[#0CA6B7] bg-[#0CA6B7] text-white"
                : "border-[#E5EAF0] bg-white text-[#536B89]"
            } ${lt >= click && lt < click + 0.2 ? "scale-95" : ""}`}
          >
            {filtered ? "By Department" : "All Employees"}
          </span>
          <Pointer
            phase={ptrPhase(lt, click)}
            pressed={lt >= click && lt < click + 0.2}
          />
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          ["Total Staff", `${countUp}`, lt >= 0.2],
          ["Departments", "4", lt >= 0.5],
          ["Branches", "6", lt >= 0.8],
        ].map(([label, val, on]) => (
          <div
            key={label}
            className={`rounded-lg border border-[#E5EAF0] bg-white px-3 py-2 ${show(
              on
            )}`}
          >
            <p className="text-[10px] text-[#8493A7]">{label}</p>
            <p className="mt-0.5 text-base font-bold text-[#111827]">{val}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1.5 rounded-xl border border-[#E5EAF0] bg-white p-3">
        {departments.map((dept) => {
          const on = lt >= dept.at;
          const barW = on ? dept.pct : 0;
          return (
            <div key={dept.name} className={show(on)}>
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#111827]">{dept.name}</span>
                <span className="font-semibold text-[#0CA6B7]">
                  {dept.count} staff
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#F1F5F9]">
                <div
                  className="h-full rounded-full bg-[#0CA6B7] transition-all duration-700"
                  style={{ width: `${barW}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const weeklyBars = [
  { day: "Mon", height: 75 },
  { day: "Tue", height: 90 },
  { day: "Wed", height: 65 },
  { day: "Thu", height: 85 },
  { day: "Fri", height: 95 },
  { day: "Sat", height: 55 },
  { day: "Sun", height: 35 },
];

const SceneAttendance = ({ lt }) => {
  const click = 1.9;
  const weekly = lt >= click + 0.2;
  const rate = Math.round(87 * ease(clamp((lt - 0.3) / 1.2)));
  const present = Math.round(216 * ease(clamp((lt - 0.4) / 1.2)));
  const chartGrowth = ease(clamp((lt - 2.1) / 1.3));

  return (
    <div className="mx-auto w-full max-w-[520px] space-y-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            Workforce Attendance
          </p>
          <p className="text-[10px] text-[#8493A7]">Illustrative demo data</p>
        </div>

        <span className="relative inline-flex rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-0.5">
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ${
              !weekly ? "bg-white text-[#111827] shadow-sm" : "text-[#8493A7]"
            }`}
          >
            Daily
          </span>
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors ${
              weekly ? "bg-[#0CA6B7] text-white" : "text-[#536B89]"
            }`}
          >
            Weekly
          </span>
          <Pointer
            phase={ptrPhase(lt, click)}
            pressed={lt >= click && lt < click + 0.2}
          />
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div
          className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
            lt >= 0.2
          )}`}
        >
          <p className="text-[10px] text-[#8493A7]">Attendance Rate</p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-xl font-bold text-[#111827]">{rate}%</span>
            <Chip tone="teal">Demo figure</Chip>
          </div>
        </div>
        <div
          className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
            lt >= 0.4
          )}`}
        >
          <p className="text-[10px] text-[#8493A7]">Checked In Today</p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-xl font-bold text-[#111827]">
              {present}/248
            </span>
            <Chip tone="green">On time</Chip>
          </div>
        </div>
      </div>

      <div
        className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
          lt >= 1.6
        )}`}
      >
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#111827]">
            Weekly Attendance Trend
          </p>
          <span className="text-[10px] font-medium text-[#0CA6B7]">
            Peak: Fri (95%)
          </span>
        </div>

        <div className="mt-3 flex h-24 items-end justify-between gap-2.5">
          {weeklyBars.map((bar) => (
            <div
              key={bar.day}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
            >
              <div className="flex h-full w-full items-end">
                <div
                  className="w-full rounded-t bg-[#0CA6B7]/85 transition-all"
                  style={{ height: `${bar.height * chartGrowth}%` }}
                />
              </div>
              <span className="text-[10px] text-[#8493A7]">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const payrollFiles = [
  { name: "Monthly Salary Register", format: "PDF", at: 3.1 },
  { name: "Employee Payslip Batch (248)", format: "ZIP", at: 3.7 },
  { name: "PF & ESIC Record Summary", format: "XLSX", at: 4.3 },
];

const ScenePayroll = ({ lt }) => {
  const click = 1.8;
  const generating = lt >= click && lt < click + 1.0;
  const ready = lt >= click + 1.0;

  return (
    <div className="mx-auto w-full max-w-[520px] space-y-2.5">
      <div className="flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white p-3">
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Payroll Report · Current Cycle
          </p>
          <p className="text-[10px] text-[#8493A7]">
            Salary summaries &amp; payslip records
          </p>
        </div>

        {ready ? (
          <Chip tone="green">Generated</Chip>
        ) : (
          <span className="relative">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.2 ? "scale-95" : ""
              }`}
            >
              {generating ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Preparing...
                </>
              ) : (
                "Generate Report"
              )}
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.2}
            />
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div
          className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
            lt >= 0.4
          )}`}
        >
          <p className="text-[10px] text-[#8493A7]">Employees Covered</p>
          <p className="mt-1 text-lg font-bold text-[#111827]">248 Staff</p>
        </div>
        <div
          className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
            lt >= 0.7
          )}`}
        >
          <p className="text-[10px] text-[#8493A7]">Salary Records</p>
          <p className="mt-1 text-lg font-bold text-[#0CA6B7]">100% Synced</p>
        </div>
      </div>

      <ul className="space-y-1.5">
        {payrollFiles.map((file) => (
          <li
            key={file.name}
            className={`flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-white px-3 py-2 ${show(
              lt >= file.at
            )}`}
          >
            <span className="flex items-center gap-2 text-xs font-medium text-[#111827]">
              <FileSpreadsheet size={14} className="text-[#0CA6B7]" />
              {file.name}
            </span>
            <span className="flex items-center gap-2">
              <Chip tone="gray">{file.format}</Chip>
              <Check size={13} className="text-green-600" strokeWidth={2.5} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const timesheetTeams = [
  { team: "Office Workforce", hours: "820 hrs", pct: 85, at: 1.0 },
  { team: "Field Sales & Ops", hours: "740 hrs", pct: 76, at: 1.6 },
  { team: "Remote & Support", hours: "380 hrs", pct: 48, at: 2.2 },
];

const SceneTimesheets = ({ lt }) => {
  const click = 4.0;
  const exported = lt >= click + 0.3;
  const logged = Math.round(1940 * ease(clamp((lt - 0.3) / 1.3)));

  return (
    <div className="mx-auto w-full max-w-[520px] space-y-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            Timesheet Summary
          </p>
          <p className="text-[10px] text-[#8493A7]">
            Daily, weekly &amp; monthly hours
          </p>
        </div>

        {exported ? (
          <Chip tone="green">Exported CSV</Chip>
        ) : (
          <span className="relative">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.2 ? "scale-95" : ""
              }`}
            >
              <Download size={12} />
              Export CSV
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.2}
            />
          </span>
        )}
      </div>

      <div
        className={`flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 ${show(
          lt >= 0.3
        )}`}
      >
        <div>
          <p className="text-[10px] text-[#8493A7]">Total Hours Logged</p>
          <p className="text-lg font-bold text-[#111827]">{logged} hrs</p>
        </div>
        <Chip tone="teal">98% Approved</Chip>
      </div>

      <div className="space-y-2 rounded-xl border border-[#E5EAF0] bg-white p-3">
        {timesheetTeams.map((row) => {
          const on = lt >= row.at;
          return (
            <div key={row.team} className={show(on)}>
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#111827]">{row.team}</span>
                <span className="font-semibold text-[#536B89]">
                  {row.hours}
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#F1F5F9]">
                <div
                  className="h-full rounded-full bg-[#0CA6B7] transition-all duration-700"
                  style={{ width: `${on ? row.pct : 0}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={`flex items-center gap-2 rounded-lg bg-[#EAF9FA] px-3 py-2 text-[11px] font-medium text-[#0B7A87] ${show(
          lt >= 4.7
        )}`}
      >
        <Check size={13} strokeWidth={3} />
        Timesheet report ready for download
      </div>
    </div>
  );
};

/* ---------- Reports Data ---------- */

const reportModules = [
  {
    number: "01",
    icon: Users,
    title: "Employee Reports",
    description:
      "View employee details, department-wise records, designations and workforce information.",
    url: "app.trakko.si/reports/employees",
    Scene: SceneEmployees,
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Attendance Reports",
    description:
      "Review daily attendance, absences, late arrivals and employee working hours.",
    url: "app.trakko.si/reports/attendance",
    Scene: SceneAttendance,
  },
  {
    number: "03",
    icon: Wallet,
    title: "Payroll Reports",
    description:
      "Organize salary details, payroll summaries, payslips and employee payment records.",
    url: "app.trakko.si/reports/payroll",
    Scene: ScenePayroll,
  },
  {
    number: "04",
    icon: Clock3,
    title: "Timesheet Reports",
    description:
      "Track daily, weekly and monthly working hours and timesheet entries.",
    url: "app.trakko.si/reports/timesheets",
    Scene: SceneTimesheets,
  },
];

/* ---------- Left: Report List ---------- */

const ReportList = ({ index, lt, onSelect }) => (
  <ol className="space-y-2">
    {reportModules.map((item, i) => {
      const Icon = item.icon;
      const active = i === index;
      const complete = i < index;

      return (
        <li key={item.title}>
          <button
            type="button"
            onClick={() => onSelect(i)}
            aria-current={active ? "step" : undefined}
            className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
              active
                ? "border-[#BCE9EC] bg-white shadow-sm"
                : "border-transparent hover:bg-white/80"
            }`}
          >
            <span className="flex items-start gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  active
                    ? "bg-[#0CA6B7] text-white"
                    : complete
                    ? "bg-[#0CA6B7]/15 text-[#0CA6B7]"
                    : "bg-[#EAF9FA] text-[#0CA6B7]"
                }`}
              >
                <Icon size={18} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span
                    className={`block text-sm font-semibold ${
                      active ? "text-[#111827]" : "text-[#475569]"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#94A3B8]">
                    {item.number}
                  </span>
                </span>
                <span className="mt-0.5 block text-xs leading-5 text-[#8493A7]">
                  {item.description}
                </span>
              </span>
            </span>

            {active && (
              <span className="mt-3 block h-1 overflow-hidden rounded-full bg-[#E5EAF0]">
                <span
                  className="block h-full rounded-full bg-[#0CA6B7]"
                  style={{ width: `${(lt / SCENE) * 100}%` }}
                />
              </span>
            )}
          </button>
        </li>
      );
    })}
  </ol>
);

/* ---------- Right: Video Player ---------- */

const ReportPlayer = ({ t, index, lt, playing, setPlaying, onSeek }) => {
  const { Scene } = reportModules[index];

  const handleBarClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = clamp((e.clientX - rect.left) / rect.width);
    onSeek(ratio * TOTAL);
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-xl shadow-slate-200/70">
      {/* Browser Bar */}
      <div className="flex items-center gap-3 border-b border-[#E5EAF0] bg-[#F8FAFC] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </span>

        <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-[#536B89] ring-1 ring-[#E5EAF0]">
          {reportModules[index].url}
        </span>

        <span className="hidden text-[10px] font-semibold text-[#8493A7] sm:block">
          Demo data
        </span>
      </div>

      {/* Stage */}
      <div className="h-[340px] overflow-hidden bg-[#FBFDFE] p-4 sm:p-5">
        <p className="mb-3 text-[11px] font-semibold text-[#0CA6B7]">
          Report {index + 1} of 4 · {reportModules[index].title}
        </p>
        <div key={index} className="tk-fade">
          <Scene lt={lt} />
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex items-center gap-3 border-t border-[#E5EAF0] bg-white px-3 py-2.5">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause report preview" : "Play report preview"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-white transition-colors hover:bg-[#098C9B]"
        >
          {playing ? (
            <Pause size={14} fill="currentColor" />
          ) : (
            <Play size={14} fill="currentColor" className="ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={handleBarClick}
          aria-label="Seek timeline"
          className="group relative flex h-4 flex-1 cursor-pointer items-center"
        >
          <span className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5EAF0]">
            <span
              className="block h-full rounded-full bg-[#0CA6B7]"
              style={{ width: `${(t / TOTAL) * 100}%` }}
            />
          </span>
        </button>

        <span className="shrink-0 text-[11px] tabular-nums text-[#8493A7]">
          {fmt(t)} / {fmt(TOTAL)}
        </span>
      </div>
    </div>
  );
};

/* ---------- Section ---------- */

const ReportsSection = () => {
  const rootRef = useRef(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setT(SCENE - 0.5);
    }
  }, []);

  useEffect(() => {
    if (!playing || !visible) return undefined;
    const id = setInterval(() => setT((v) => (v + TICK) % TOTAL), TICK * 1000);
    return () => clearInterval(id);
  }, [playing, visible]);

  const index = Math.min(reportModules.length - 1, Math.floor(t / SCENE));
  const lt = t - index * SCENE;
  const jumpTo = (i) => setT(i * SCENE);

  return (
    <section className="relative overflow-hidden bg-[#F7FAFC] py-14 sm:py-20">
      <style>{`
        @keyframes tk-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @keyframes tk-click{from{transform:scale(.6);opacity:.9}to{transform:scale(2.4);opacity:0}}
        .tk-fade{animation:tk-fade .45s ease-out}
        .tk-click{animation:tk-click .5s ease-out both}
        @media (prefers-reduced-motion: reduce){.tk-fade,.tk-click{animation:none}}
      `}</style>

      <div
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#DDF7F9]/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#DDF7F9]/60 blur-3xl"
        aria-hidden="true"
      />

      <div
        ref={rootRef}
        className="container-custom relative"
      >
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <BarChart3 size={14} />
            Reports &amp; Analytics
          </span>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
            Understand Your Workforce{" "}
            <span className="text-[#0CA6B7]">With Meaningful Reports</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536B89] sm:text-base">
            Watch how TRAKKO brings employee, attendance, payroll and timesheet
            data together in clear daily, weekly and monthly views.
          </p>
        </div>

        {/* Video + Report Selector */}
        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-8">
          <div className="order-2 lg:order-1">
            <ReportList index={index} lt={lt} onSelect={jumpTo} />
          </div>

          <div className="order-1 lg:order-2">
            <ReportPlayer
              t={t}
              index={index}
              lt={lt}
              playing={playing}
              setPlaying={setPlaying}
              onSeek={setT}
            />
          </div>
        </div>

        {/* Bottom Summary & CTA Strip */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#E5EAF0] bg-white px-5 py-4 shadow-sm sm:px-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3 lg:items-center">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
              <TrendingUp size={19} />
            </span>
            <div>
              <p className="text-sm font-bold text-[#111827]">
                Your Workforce Data, Organized in One View
              </p>
              <p className="text-xs leading-5 text-[#536B89]">
                Daily, weekly &amp; monthly reporting without switching tools.
                All dashboard figures above are illustrative demo data.
              </p>
            </div>
          </div>

          <Link
            to="/features"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#098C9B]"
          >
            Explore Platform
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ReportsSection;