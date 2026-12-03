import { useEffect, useState, useRef } from "react";
import {
  CalendarDays,
  Check,
  IndianRupee,
  MapPin,
  Pause,
  Play,
  UserCheck,
  ArrowUpRight,
  CircleDot,
  Waves,
  Layers,
  Boxes,
  Timer,
  Satellite,
  Signal,
  Users,
} from "lucide-react";

/* ============================================================
   TIMELINE
   ============================================================ */
const SCENE_LEN = 6;
const TICK = 0.1;

const scenes = [
  { id: "attendance", tab: "Attendance", title: "Live attendance", icon: UserCheck, hue: 172 },
  { id: "leave", tab: "Leave", title: "Leave approval", icon: CalendarDays, hue: 268 },
  { id: "payroll", tab: "Payroll", title: "Payroll run", icon: IndianRupee, hue: 152 },
  { id: "field", tab: "Field team", title: "Field tracking", icon: MapPin, hue: 36 },
];
const TOTAL = SCENE_LEN * scenes.length;

/* ============================================================
   HELPERS
   ============================================================ */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fmt = (s) => `00:${String(Math.floor(s)).padStart(2, "0")}`;

const pointOnPath = (pts, p) => {
  const segs = pts.slice(1).map((pt, i) => {
    const [x0, y0] = pts[i];
    return { x0, y0, dx: pt[0] - x0, dy: pt[1] - y0, len: Math.hypot(pt[0] - x0, pt[1] - y0) };
  });
  const total = segs.reduce((s, g) => s + g.len, 0);
  let d = clamp(p) * total;
  for (const g of segs) {
    if (d <= g.len) {
      const k = g.len ? d / g.len : 0;
      return [g.x0 + g.dx * k, g.y0 + g.dy * k];
    }
    d -= g.len;
  }
  return pts[pts.length - 1];
};

const reveal = (on) =>
  `transition-all duration-500 ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;

/* ============================================================
   TELEMETRY LOG
   ============================================================ */
const telemetry = {
  attendance: [
    { t: "09:02", tag: "IN", who: "Rahul Sharma", meta: "Head Office", tone: "emerald" },
    { t: "09:05", tag: "IN", who: "Priya Verma", meta: "Head Office", tone: "emerald" },
    { t: "09:08", tag: "IN", who: "Amit Patel", meta: "Site B", tone: "emerald" },
    { t: "09:12", tag: "LATE", who: "Neha Singh", meta: "+12 min", tone: "amber" },
    { t: "09:15", tag: "IN", who: "Karthik R.", meta: "Remote", tone: "emerald" },
    { t: "09:20", tag: "IN", who: "Anita Desai", meta: "Head Office", tone: "emerald" },
  ],
  leave: [
    { t: "10:00", tag: "REQ", who: "Karan Mehta", meta: "Sick · 1 day", tone: "amber" },
    { t: "10:02", tag: "OK", who: "Karan Mehta", meta: "HR approved", tone: "emerald" },
    { t: "10:05", tag: "REQ", who: "Anita Rao", meta: "Casual · 3 days", tone: "amber" },
    { t: "10:07", tag: "OK", who: "Anita Rao", meta: "HR approved", tone: "emerald" },
    { t: "10:11", tag: "REQ", who: "Priya Verma", meta: "Casual · 2 days", tone: "amber" },
    { t: "10:12", tag: "OK", who: "Priya Verma", meta: "Auto-approved", tone: "emerald" },
  ],
  payroll: [
    { t: "11:00", tag: "START", who: "Payroll cycle", meta: "Mar 2025", tone: "teal" },
    { t: "11:01", tag: "SYNC", who: "Attendance feed", meta: "248 records", tone: "teal" },
    { t: "11:02", tag: "CALC", who: "Deductions engine", meta: "PF · TDS · ESI", tone: "teal" },
    { t: "11:03", tag: "PDF", who: "Payslips generated", meta: "248 files", tone: "emerald" },
    { t: "11:03", tag: "SEND", who: "Employee app", meta: "Push notified", tone: "emerald" },
    { t: "11:04", tag: "DONE", who: "Payroll complete", meta: "0 errors", tone: "emerald" },
  ],
  field: [
    { t: "12:00", tag: "START", who: "Ravi · Site A", meta: "Route started", tone: "amber" },
    { t: "12:08", tag: "MOVE", who: "Ravi", meta: "2 km · on route", tone: "amber" },
    { t: "12:14", tag: "START", who: "Sanjay", meta: "Route started", tone: "amber" },
    { t: "12:20", tag: "MOVE", who: "Neha", meta: "1.4 km · on route", tone: "amber" },
    { t: "12:26", tag: "OK", who: "Sanjay · Site C", meta: "Reached · shared", tone: "emerald" },
    { t: "12:34", tag: "OK", who: "Ravi · Site B", meta: "Reached · shared", tone: "emerald" },
  ],
};

const TONES = {
  emerald: { dot: "bg-emerald-500", text: "text-emerald-600", chip: "bg-emerald-50 border-emerald-200" },
  amber:   { dot: "bg-amber-500",   text: "text-amber-600",   chip: "bg-amber-50 border-amber-200" },
  teal:    { dot: "bg-teal-500",    text: "text-teal-600",    chip: "bg-teal-50 border-teal-200" },
};

/* ============================================================
   SCENE VIEWS (Light Theme)
   ============================================================ */

const checkIns = [
  { name: "Rahul Sharma", role: "Designer", time: "09:05", loc: "Head Office" },
  { name: "Priya Verma", role: "PM", time: "09:12", loc: "Head Office" },
  { name: "Amit Patel", role: "Engineer", time: "09:20", loc: "Site B" },
];

const AttendanceScene = ({ lt }) => {
  const p = ease(clamp(lt / 3.5));
  const C = 2 * Math.PI * 42;
  return (
    <div className="grid h-full grid-cols-1 gap-3 md:grid-cols-[220px_1fr]">
      <div className="relative flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative h-32 w-32 md:h-40 md:w-40">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#F1F5F9" strokeWidth="6" />
            <circle
              cx="50" cy="50" r="42" fill="none"
              stroke="url(#g-att)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - 0.87 * p)}
              style={{ filter: "drop-shadow(0 0 6px rgba(20,184,166,.4))" }}
            />
            <defs>
              <linearGradient id="g-att" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl md:text-3xl font-bold tabular-nums text-slate-800">{Math.round(87 * p)}%</span>
            <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-400">present</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["In", Math.round(216 * p), "border-emerald-200 bg-emerald-50 text-emerald-600"],
            ["Leave", Math.round(12 * p), "border-amber-200 bg-amber-50 text-amber-600"],
            ["Away", Math.round(20 * p), "border-rose-200 bg-rose-50 text-rose-600"],
          ].map(([label, val, cls]) => (
            <div key={label} className={`rounded-xl border p-2 md:p-2.5 ${cls}`}>
              <p className="text-base md:text-lg font-bold tabular-nums">{val}</p>
              <p className="text-[9px] md:text-[10px] opacity-70">{label}</p>
            </div>
          ))}
        </div>

        <ul className="flex-1 space-y-1.5 overflow-hidden">
          {checkIns.map((c, i) => (
            <li
              key={c.name}
              className={`flex items-center gap-2.5 rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 shadow-sm ${reveal(lt > 1 + i * 1.1)}`}
            >
              <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-[10px] font-bold text-white shadow-sm">
                {c.name[0]}
                <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-400" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] md:text-[12px] font-semibold text-slate-800">{c.name}</p>
                <p className="truncate text-[9px] md:text-[10px] text-slate-400">{c.role} · {c.loc}</p>
              </div>
              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] md:text-[10px] font-bold tabular-nums text-emerald-600">
                {c.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const LeaveScene = ({ lt }) => {
  const clicked = lt >= 2.8;
  const cursorNear = lt >= 1.4;
  return (
    <div className="grid h-full grid-cols-1 gap-3 md:grid-cols-[1fr_180px]">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 md:p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 md:gap-3">
            <span className="flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-fuchsia-500 text-sm md:text-base font-bold text-white shadow-md shadow-violet-500/20">
              P
            </span>
            <div>
              <p className="text-[13px] md:text-sm font-semibold text-slate-800">Priya Verma</p>
              <p className="text-[10px] md:text-[11px] text-slate-400">Product Manager · 2 days off</p>
            </div>
          </div>
          <span
            className={`rounded-full px-2 md:px-2.5 py-1 text-[9px] md:text-[10px] font-bold uppercase tracking-wider transition-colors ${
              clicked
                ? "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200"
                : "bg-amber-50 text-amber-600 ring-1 ring-amber-200"
            }`}
          >
            {clicked ? "Approved" : "Pending"}
          </span>
        </div>

        <p className="mt-3 rounded-lg border border-slate-100 bg-slate-50 p-2.5 md:p-3 text-[11px] md:text-[12px] leading-5 text-slate-600">
          "Family function out of town. Work handed over to the team."
        </p>

        <div className="mt-3 flex gap-2">
          <span className="flex-1 rounded-lg border border-slate-200 py-1.5 md:py-2 text-center text-[10px] md:text-[11px] font-semibold text-slate-500">
            Reject
          </span>
          <div className="relative flex-1">
            <span
              className={`block rounded-lg py-1.5 md:py-2 text-center text-[10px] md:text-[11px] font-semibold transition-all duration-200 ${
                clicked
                  ? "scale-95 bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                  : "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/20"
              }`}
            >
              {clicked ? "✓ Approved" : "Approve"}
            </span>
            <svg
              viewBox="0 0 20 20"
              className="absolute left-1/2 top-1/2 h-5 w-5 drop-shadow transition-transform duration-[1200ms] ease-out pointer-events-none"
              style={{ transform: cursorNear ? "translate(4px, 4px)" : "translate(50px, 40px)" }}
            >
              <path d="M3 2l12 7-5 1.5L7.5 16z" fill="#0f172a" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className={`mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 md:px-3 py-1.5 md:py-2 text-[10px] md:text-[11px] font-medium text-emerald-700 ${reveal(lt > 3.4)}`}>
          <Check size={13} /> Employee notified.
        </div>
      </div>

      {/* Queue panel is hidden on small mobile screens to prevent squishing */}
      <div className="hidden md:block rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <p className="text-[10px] uppercase tracking-wider text-slate-400">Queue</p>
        <p className="mt-1 text-2xl md:text-3xl font-bold tabular-nums text-slate-800">{clicked ? "07" : "08"}</p>
        <p className="text-[10px] text-slate-400">pending requests</p>
        <div className="mt-3 space-y-1.5">
          {["Karan M.", "Anita R.", "Rohit S."].map((n) => (
            <div key={n} className="flex items-center gap-1.5 rounded-md bg-slate-50 px-1.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="truncate text-[10px] text-slate-600">{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const payrollSteps = [
  ["Attendance synced", 0.25],
  ["Deductions calculated", 0.55],
  ["Payslips generated", 0.9],
];

const PayrollScene = ({ lt }) => {
  const p = clamp((lt - 0.5) / 3.8);
  const done = p >= 1;
  return (
    <div className="grid h-full grid-cols-1 gap-3 md:grid-cols-[1fr_200px]">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 md:p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-[13px] md:text-sm font-semibold text-slate-800">Monthly payroll</p>
          <span
            className={`rounded-full px-2 py-0.5 text-[9px] md:text-[10px] font-bold uppercase tracking-wider ${
              done ? "bg-emerald-50 text-emerald-600" : "bg-teal-50 text-teal-600"
            }`}
          >
            {done ? "Processed" : "Running"}
          </span>
        </div>

        <p className="mt-2 md:mt-3 text-3xl md:text-4xl font-bold tabular-nums text-slate-800">
          {Math.round(248 * p)}
          <span className="ml-1 text-xs md:text-sm font-medium text-slate-400">/ 248</span>
        </p>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400"
            style={{ width: `${p * 100}%`, boxShadow: "0 0 10px rgba(20,184,166,.5)" }}
          />
        </div>
        <p className="mt-2 text-[9px] md:text-[10px] text-slate-400">Payslips pushed to the employee app on completion.</p>
      </div>

      <ul className="hidden md:flex flex-col justify-between gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        {payrollSteps.map(([label, at], i) => {
          const ok = p >= at;
          return (
            <li key={label} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-2">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-all ${
                  ok
                    ? "bg-gradient-to-br from-teal-400 to-emerald-500 text-white shadow-sm"
                    : "border border-slate-200 text-slate-400"
                }`}
              >
                {ok ? <Check size={11} strokeWidth={3} /> : i + 1}
              </span>
              <span className={`truncate text-[11px] ${ok ? "font-medium text-slate-700" : "text-slate-400"}`}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const routes = [
  { name: "Ravi", color: "#14b8a6", pts: [[20, 120], [70, 90], [120, 100], [180, 60], [260, 40]] },
  { name: "Sanjay", color: "#f59e0b", pts: [[30, 30], [90, 50], [140, 40], [200, 90], [270, 110]] },
  { name: "Neha", color: "#0ea5e9", pts: [[40, 80], [100, 70], [150, 120], [220, 125], [280, 80]] },
];

const FieldScene = ({ lt }) => {
  const p = ease(clamp(lt / 5.5));
  return (
    <div className="grid h-full grid-cols-1 gap-3 md:grid-cols-[1fr_160px]">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm h-40 md:h-auto">
        <svg viewBox="0 0 300 150" className="block h-full w-full">
          <defs>
            <pattern id="cc-grid-light" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="#F1F5F9" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="300" height="150" fill="#FAFCFE" />
          <rect width="300" height="150" fill="url(#cc-grid-light)" />
          {routes.map((r) => {
            const [x, y] = pointOnPath(r.pts, p);
            return (
              <g key={r.name}>
                <polyline
                  points={r.pts.map((q) => q.join(",")).join(" ")}
                  fill="none" stroke={r.color} strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="3 5" strokeLinecap="round"
                />
                <circle cx={x} cy={y} r="10" fill={r.color} opacity="0.15">
                  <animate attributeName="r" values="6;14;6" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <circle cx={x} cy={y} r="4" fill={r.color} stroke="#fff" strokeWidth="1.5" style={{ filter: `drop-shadow(0 0 4px ${r.color})` }} />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="hidden md:flex flex-col gap-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
        <p className="text-[10px] uppercase tracking-wider text-slate-400">Live units</p>
        {routes.map((r) => (
          <div key={r.name} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: r.color, boxShadow: `0 0 6px ${r.color}` }} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-slate-800">{r.name}</p>
              <p className="truncate text-[9px] text-slate-400">On route</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const sceneViews = [AttendanceScene, LeaveScene, PayrollScene, FieldScene];

/* ============================================================
   TELEMETRY FEED
   ============================================================ */

const TelemetryFeed = ({ scene, lt }) => {
  const events = telemetry[scene.id];
  const shown = Math.ceil(ease(clamp(lt / (SCENE_LEN - 1))) * events.length);
  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = 0;
  }, [scene.id]);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Signal size={12} className="text-teal-500" />
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Telemetry</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-teal-50 px-1.5 py-0.5 text-[9px] font-bold text-teal-600 ring-1 ring-teal-200">
          <span className="h-1 w-1 animate-pulse rounded-full bg-teal-500" />
          LIVE
        </span>
      </div>

      <div ref={feedRef} className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {events.map((e, i) => {
          const on = i < shown;
          const tone = TONES[e.tone];
          return (
            <div
              key={i}
              className={`group flex items-start gap-2 rounded-lg border px-2 py-1.5 transition-all duration-500 ${
                on ? "border-slate-100 bg-slate-50 opacity-100" : "border-transparent opacity-30"
              }`}
            >
              <div className="flex flex-col items-center pt-0.5">
                <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} style={{ boxShadow: `0 0 4px currentColor` }} />
                {i < events.length - 1 && <span className="mt-1 h-4 w-px bg-slate-200" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className={`rounded px-1 py-px text-[8px] font-bold tracking-wider ${tone.text} ${tone.chip} border`}>
                    {e.tag}
                  </span>
                  <span className="text-[9px] tabular-nums text-slate-400">{e.t}</span>
                </div>
                <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-800">{e.who}</p>
                <p className="truncate text-[9px] text-slate-400">{e.meta}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================
   SIDE RAIL
   ============================================================ */

const Rail = ({ index }) => {
  const stats = [
    { icon: Users, label: "Team", value: "248", tone: "text-teal-500" },
    { icon: Timer, label: "Avg hrs", value: "8.2", tone: "text-violet-500" },
    { icon: Boxes, label: "Sites", value: "14", tone: "text-amber-500" },
    { icon: Waves, label: "Uptime", value: "99%", tone: "text-emerald-500" },
  ];
  return (
    <div className="hidden w-[68px] shrink-0 flex-col items-center gap-2 border-r border-slate-100 bg-slate-50/60 py-3 md:flex rounded-l-[27px]">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 text-sm font-bold text-white shadow-md shadow-teal-500/30">
        T
      </div>
      <div className="mt-2 flex flex-col gap-1">
        {stats.map((s, i) => (
          <button
            key={s.label}
            className={`group relative flex h-11 w-11 flex-col items-center justify-center rounded-lg transition ${
              i === index % 4 ? "bg-white ring-1 ring-slate-200 shadow-sm" : "hover:bg-white/70"
            }`}
          >
            <s.icon size={14} className={s.tone} />
            <span className="mt-0.5 text-[8px] font-bold tabular-nums text-slate-500">{s.value}</span>
          </button>
        ))}
      </div>
      <div className="mt-auto flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-400 ring-1 ring-slate-200">
        <Layers size={14} />
      </div>
    </div>
  );
};

/* ============================================================
   FILMSTRIP SCRUBBER (Horizontal scroll on mobile, expanded on desktop)
   ============================================================ */

const Filmstrip = ({ t, index, lt, setT }) => {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide md:gap-3 md:overflow-hidden">
      {scenes.map((s, i) => {
        const isDone = i < index;
        const isActive = i === index;
        const fill = isDone ? 100 : isActive ? (lt / SCENE_LEN) * 100 : 0;
        const Icon = s.icon;
        return (
          <button
            key={s.id}
            onClick={() => setT(i * SCENE_LEN)}
            className={`group relative flex min-w-[120px] shrink-0 flex-col justify-between overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-200 md:flex-1 md:p-3 ${
              isActive
                ? "border-teal-400 bg-teal-50/50 shadow-sm ring-1 ring-teal-400/20"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm"
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span className={`flex items-center gap-1.5 text-[11px] md:text-xs font-semibold ${isActive ? "text-teal-700" : "text-slate-600"}`}>
                <Icon size={13} className={isActive ? "text-teal-600" : "text-slate-400 group-hover:text-slate-600"} />
                {s.tab}
              </span>
              <span className={`text-[9px] md:text-[10px] font-bold tabular-nums tracking-wider ${isActive ? "text-teal-600" : "text-slate-400"}`}>
                0{i + 1}
              </span>
            </div>
            
            <div className="mt-2 flex w-full items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-100 ease-linear ${
                    isActive ? "bg-teal-500" : isDone ? "bg-slate-300" : "bg-transparent"
                  }`}
                  style={{ width: `${fill}%`, boxShadow: isActive ? "0 0 6px rgba(20,184,166,.6)" : "none" }}
                />
              </div>
              {isActive && <Play size={10} className="fill-teal-600 text-teal-600" />}
            </div>
          </button>
        );
      })}
    </div>
  );
};

/* ============================================================
   MAIN PLAYER
   ============================================================ */

const DashboardPreview = () => {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setT(SCENE_LEN - 0.5);
    }
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setT((v) => (v + TICK) % TOTAL), TICK * 1000);
    return () => clearInterval(id);
  }, [playing]);

  const index = Math.min(scenes.length - 1, Math.floor(t / SCENE_LEN));
  const lt = t - index * SCENE_LEN;
  const Scene = sceneViews[index];
  const Icon = scenes[index].icon;
  const hue = scenes[index].hue;

  return (
    <div
      className="relative w-full overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/90 backdrop-blur-xl"
      style={{
        boxShadow: `0 20px 60px -15px hsl(${hue} 60% 40% / 0.15), 0 0 0 1px hsl(${hue} 40% 80% / 0.4)`,
        transition: "box-shadow 800ms ease",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          background: `radial-gradient(ellipse at 20% 0%, hsl(${hue} 80% 90% / 0.8), transparent 55%), radial-gradient(ellipse at 100% 100%, hsl(${(hue + 40) % 360} 80% 90% / 0.6), transparent 55%)`,
          transition: "background 800ms ease",
        }}
      />

      <style>{`
        @keyframes cc-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes cc-ping{0%{box-shadow:0 0 0 0 rgba(45,212,191,.55)}100%{box-shadow:0 0 0 6px rgba(45,212,191,0)}}
        .cc-fade{animation:cc-fade .4s ease-out}
        .cc-ping{animation:cc-ping 1.6s ease-out infinite}
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce){.cc-fade,.cc-ping{animation:none}}
      `}</style>

      {/* TOP CHROME */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-100 bg-white/60 px-4 py-2.5 backdrop-blur-sm md:px-5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-teal-300 shadow-sm">
            <Satellite size={12} />
          </span>
          <span className="text-[12px] font-semibold tracking-wide text-slate-800">TRAKKO · Command Center</span>
          <span className="hidden rounded-full border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-400 sm:inline">
            LIVE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="hidden items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[9px] tabular-nums text-slate-500 ring-1 ring-slate-200 sm:flex">
            <CircleDot size={8} className="text-emerald-500" /> 0 errors · 24ms
          </span>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-slate-800"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" className="ml-0.5" />}
          </button>
        </div>
      </div>

      {/* BODY */}
      <div className="relative z-10 flex">
        <Rail index={index} />

        <div className="min-w-0 flex-1 p-3 md:p-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md"
                style={{ background: `hsl(${hue} 80% 94%)`, color: `hsl(${hue} 70% 40%)` }}
              >
                <Icon size={12} />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-slate-800">{scenes[index].title}</p>
                <p className="text-[9px] text-slate-400">Scene {index + 1} of 4</p>
              </div>
            </div>
            <div className="hidden items-center gap-1 text-[9px] font-bold tabular-nums text-slate-400 sm:flex">
              <span>{fmt(t)}</span>
              <span className="text-slate-300">/</span>
              <span>{fmt(TOTAL)}</span>
            </div>
          </div>

          {/* Scene Body with dynamic height on mobile */}
          <div key={scenes[index].id} className="cc-fade min-h-[300px] md:min-h-[280px]">
            <Scene lt={lt} />
          </div>
        </div>

        <div className="hidden w-[200px] shrink-0 border-l border-slate-100 p-3 lg:block">
          <div className="h-[320px]">
            <TelemetryFeed scene={scenes[index]} lt={lt} />
          </div>
        </div>
      </div>

      {/* FILMSTRIP */}
      <div className="relative z-10 border-t border-slate-100 bg-slate-50/50">
        <Filmstrip t={t} index={index} lt={lt} setT={setT} />
      </div>

      {/* STATUS BAR */}
      <div className="relative z-10 flex items-center justify-between border-t border-slate-100 bg-white/80 px-4 py-1.5 text-[9px] text-slate-400 md:px-5">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-500" /> demo data
          </span>
          <span className="hidden sm:inline">illustrative figures</span>
        </div>
        <div className="flex items-center gap-2">
          <span>© TRAKKO 2025</span>
          <ArrowUpRight size={9} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;