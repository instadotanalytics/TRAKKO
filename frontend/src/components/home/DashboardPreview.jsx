import { useEffect, useState } from "react";
import {
  CalendarDays,
  Check,
  IndianRupee,
  MapPin,
  Pause,
  Play,
  UserCheck,
} from "lucide-react";

/* ---------- Timeline ---------- */

const SCENE_LEN = 6; // seconds per scene
const TICK = 0.1;

const scenes = [
  { id: "attendance", tab: "Attendance", title: "Live attendance", icon: UserCheck },
  { id: "leave", tab: "Leave", title: "Leave approval", icon: CalendarDays },
  { id: "payroll", tab: "Payroll", title: "Payroll run", icon: IndianRupee },
  { id: "field", tab: "Field team", title: "Field tracking", icon: MapPin },
];
const TOTAL = SCENE_LEN * scenes.length;

/* ---------- Helpers ---------- */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fmt = (s) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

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

/* ---------- Scenes ---------- */

const checkIns = [
  { name: "Rahul Sharma", time: "09:05 AM" },
  { name: "Priya Verma", time: "09:12 AM" },
  { name: "Amit Patel", time: "09:20 AM" },
];

const AttendanceScene = ({ lt }) => {
  const p = ease(clamp(lt / 3.5));
  const C = 2 * Math.PI * 34;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-5 rounded-xl border border-[#E5EAF0] bg-white p-4">
        <div className="relative h-20 w-20 shrink-0">
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
            <circle cx="40" cy="40" r="34" fill="none" stroke="#E5EAF0" strokeWidth="8" />
            <circle
              cx="40" cy="40" r="34" fill="none" stroke="#0CA6B7" strokeWidth="8"
              strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - 0.87 * p)}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-[#111827]">
            {Math.round(87 * p)}%
          </span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2 text-center">
          {[
            ["Present", Math.round(216 * p)],
            ["On leave", Math.round(12 * p)],
            ["Absent", Math.round(20 * p)],
          ].map(([label, val]) => (
            <div key={label} className="rounded-lg bg-[#F8FAFC] py-2">
              <p className="text-xl font-bold tabular-nums text-[#111827]">{val}</p>
              <p className="text-[11px] text-[#8493A7]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <ul className="space-y-2">
        {checkIns.map((c, i) => (
          <li
            key={c.name}
            className={`flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-[#E5EAF0] ${reveal(lt > 1 + i * 1.2)}`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E5F7F8] text-sm font-bold text-[#0CA6B7]">
                {c.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold text-[#111827]">{c.name}</p>
                <p className="text-xs text-[#8493A7]">Checked in · {c.time}</p>
              </div>
            </div>
            <span className="rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-600">
              Present
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const LeaveScene = ({ lt }) => {
  const clicked = lt >= 2.8;
  const cursorNear = lt >= 1.4;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E5EAF0] bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5F7F8] font-bold text-[#0CA6B7]">
              P
            </span>
            <div>
              <p className="text-sm font-semibold text-[#111827]">Priya Verma</p>
              <p className="text-xs text-[#8493A7]">Casual leave · 2 days</p>
            </div>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-300 ${
              clicked ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-500"
            }`}
          >
            {clicked ? "Approved" : "Pending"}
          </span>
        </div>

        <p className="mt-3 rounded-lg bg-[#F8FAFC] p-3 text-xs leading-5 text-[#536B89]">
          Family function out of town. Work is handed over to the team.
        </p>

        <div className="mt-4 flex gap-2">
          <span className="flex-1 rounded-lg border border-[#E5EAF0] py-2 text-center text-xs font-semibold text-[#536B89]">
            Reject
          </span>
          <div className="relative flex-1">
            <span
              className={`block rounded-lg py-2 text-center text-xs font-semibold text-white transition-all duration-200 ${
                clicked ? "scale-95 bg-[#098C9B]" : "bg-[#0CA6B7]"
              }`}
            >
              {clicked ? "Approved" : "Approve"}
            </span>
            {/* simulated cursor */}
            <svg
              viewBox="0 0 20 20"
              className="absolute left-1/2 top-1/2 h-5 w-5 drop-shadow transition-transform duration-[1200ms] ease-out"
              style={{ transform: cursorNear ? "translate(4px, 4px)" : "translate(70px, 60px)" }}
            >
              <path d="M3 2l12 7-5 1.5L7.5 16z" fill="#111827" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-white px-4 py-3 ring-1 ring-[#E5EAF0]">
        <span className="text-xs text-[#536B89]">Pending requests</span>
        <span className="text-lg font-bold tabular-nums text-[#111827]">{clicked ? "07" : "08"}</span>
      </div>

      <div className={`flex items-center gap-2 rounded-lg bg-[#F0FBFC] px-3 py-2.5 text-xs font-medium text-[#0B7A87] ${reveal(lt > 3.4)}`}>
        <Check size={14} /> Leave approved. Employee notified instantly.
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
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E5EAF0] bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-[#111827]">Monthly payroll</p>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              done ? "bg-green-50 text-green-600" : "bg-[#F0FBFC] text-[#0CA6B7]"
            }`}
          >
            {done ? "Processed" : "Processing"}
          </span>
        </div>

        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#E5EAF0]">
          <div className="h-full rounded-full bg-[#0CA6B7]" style={{ width: `${p * 100}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-[#8493A7]">
          <span>Payslips</span>
          <span className="font-semibold tabular-nums text-[#111827]">{Math.round(248 * p)} / 248</span>
        </div>
      </div>

      <ul className="space-y-2">
        {payrollSteps.map(([label, at]) => {
          const ok = p >= at;
          return (
            <li key={label} className="flex items-center gap-3 rounded-lg bg-white px-3 py-2.5 ring-1 ring-[#E5EAF0]">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors duration-300 ${
                  ok ? "bg-[#0CA6B7] text-white" : "border border-[#CBD5E1]"
                }`}
              >
                {ok && <Check size={12} strokeWidth={3} />}
              </span>
              <span className={`text-sm ${ok ? "font-medium text-[#111827]" : "text-[#8493A7]"}`}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const routes = [
  { name: "Ravi", color: "#0CA6B7", pts: [[20, 120], [70, 90], [120, 100], [180, 60], [260, 40]] },
  { name: "Sanjay", color: "#F59E0B", pts: [[30, 30], [90, 50], [140, 40], [200, 90], [270, 110]] },
  { name: "Neha", color: "#1688B5", pts: [[40, 80], [100, 70], [150, 120], [220, 125], [280, 80]] },
];

const FieldScene = ({ lt }) => {
  const p = ease(clamp(lt / 5.5));

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-[#E5EAF0] bg-white">
        <svg viewBox="0 0 300 150" className="block h-auto w-full">
          <defs>
            <pattern id="tk-grid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M25 0H0V25" fill="none" stroke="#EDF2F7" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="300" height="150" fill="#F8FAFC" />
          <rect width="300" height="150" fill="url(#tk-grid)" />
          {routes.map((r) => {
            const [x, y] = pointOnPath(r.pts, p);
            return (
              <g key={r.name}>
                <polyline
                  points={r.pts.map((q) => q.join(",")).join(" ")}
                  fill="none" stroke={r.color} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round"
                />
                <circle cx={x} cy={y} r="9" fill={r.color} opacity="0.2" />
                <circle cx={x} cy={y} r="4.5" fill={r.color} stroke="#fff" strokeWidth="1.5" />
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="grid grid-cols-3 gap-2">
        {routes.map((r) => (
          <li key={r.name} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 ring-1 ring-[#E5EAF0]">
            <span className="h-2 w-2 rounded-full" style={{ background: r.color }} />
            <div>
              <p className="text-xs font-semibold text-[#111827]">{r.name}</p>
              <p className="text-[10px] text-[#8493A7]">On route</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const sceneViews = [AttendanceScene, LeaveScene, PayrollScene, FieldScene];

/* ---------- Player ---------- */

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

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-xl shadow-slate-200/70">
      <style>{`
        @keyframes tk-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @keyframes tk-ping{0%{box-shadow:0 0 0 0 rgba(12,166,183,.55)}100%{box-shadow:0 0 0 7px rgba(12,166,183,0)}}
        .tk-fade{animation:tk-fade .45s ease-out}
        .tk-live{animation:tk-ping 1.6s ease-out infinite}
        @media (prefers-reduced-motion: reduce){.tk-fade,.tk-live{animation:none}}
      `}</style>

      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-[#E5EAF0] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0CA6B7] text-xs font-bold text-white">T</span>
          <span className="text-sm font-semibold text-[#111827]">TRAKKO Dashboard</span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-[#F0FBFC] px-2.5 py-1 text-[11px] font-semibold text-[#0CA6B7]">
          <span className={`h-1.5 w-1.5 rounded-full bg-[#0CA6B7] ${playing ? "tk-live" : ""}`} />
          {playing ? "Live preview" : "Paused"}
        </span>
      </div>

      {/* Stage */}
      <div className="min-h-[340px] bg-[#FBFDFE] p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#111827]">
          <Icon size={16} className="text-[#0CA6B7]" />
          {scenes[index].title}
        </div>
        <div key={scenes[index].id} className="tk-fade">
          <Scene lt={lt} />
        </div>
      </div>

      {/* Controls */}
      <div className="border-t border-[#E5EAF0] px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause demo" : "Play demo"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-white transition-colors hover:bg-[#098C9B]"
          >
            {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
          </button>

          <div className="grid flex-1 grid-cols-4 gap-1.5">
            {scenes.map((s, i) => {
              const fill = i < index ? 100 : i === index ? (lt / SCENE_LEN) * 100 : 0;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setT(i * SCENE_LEN)}
                  aria-label={`Go to ${s.tab}`}
                  aria-current={i === index}
                  className="group text-left"
                >
                  <span className="block h-1 overflow-hidden rounded-full bg-[#E5EAF0]">
                    <span className="block h-full rounded-full bg-[#0CA6B7]" style={{ width: `${fill}%` }} />
                  </span>
                  <span
                    className={`mt-1.5 block truncate text-[11px] font-medium transition-colors ${
                      i === index ? "text-[#0CA6B7]" : "text-[#8493A7] group-hover:text-[#536B89]"
                    }`}
                  >
                    {s.tab}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="w-[68px] shrink-0 text-right text-[11px] tabular-nums text-[#8493A7]">
            {fmt(t)} / {fmt(TOTAL)}
          </span>
        </div>

        <p className="mt-2 text-center text-[10px] text-[#8493A7]">
          Illustrative demo data. Names and figures are not real.
        </p>
      </div>
    </div>
  );
};

export default DashboardPreview;