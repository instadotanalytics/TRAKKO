import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  CalendarPlus,
  Check,
  FileText,
  Fingerprint,
  IndianRupee,
  BarChart3,
  MapPin,
  Smartphone,
  Users,
  Zap,
} from "lucide-react";

/* ---------- Static content ---------- */

const features = [
  "Employee Management",
  "Attendance & Leave",
  "Payroll & Compliance",
  "Field Workforce Tracking",
];

const sideMenu = ["Dashboard", "Employees", "Attendance", "Leave", "Payroll", "Field Team", "Reports"];
const activeMenu = [2, 3, 4, 5]; // sidebar item highlighted in each scene

const sceneMeta = [
  { title: "Attendance today", sub: "Live check-ins from every location" },
  { title: "Leave requests", sub: "Approve in one click" },
  { title: "Payroll run", sub: "Monthly cycle" },
  { title: "Field team", sub: "Live locations on route" },
];

const captions = [
  "Check in on the app, the dashboard updates instantly",
  "Request raised on mobile, approved on the web",
  "Payroll runs, the payslip lands on the phone",
  "Field staff share live location from the site",
];

/* ---------- Timeline helpers ---------- */

const SCENE = 5; // seconds per scene
const SCENES = 4;
const TOTAL = SCENE * SCENES;
const TICK = 0.1;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const show = (on) =>
  `transition-all duration-500 ${on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`;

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

// Values that carry across scenes so both devices tell one story
const liveStats = (t) => {
  const present =
    t < SCENE ? Math.round(215 * ease(clamp(t / 2))) + (t >= 3 ? 1 : 0) : 216;
  const pending = t >= SCENE + 3.4 && t < SCENE + 4.4 ? 8 : 7;
  return { present, pending };
};

/* ---------- Laptop scenes ---------- */

const checkInRows = [
  { name: "Amit P.", time: "09:02", at: 0.6 },
  { name: "Neha S.", time: "09:03", at: 1.2 },
  { name: "Rahul S.", time: "09:05", at: 3.0, mobile: true },
];

const LapAttendance = ({ lt }) => {
  const p = ease(clamp(lt / 2.5));
  return (
    <div className="flex h-[160px] gap-2">
      <div className="flex-1 rounded-md border border-[#E5EAF0] bg-white p-2">
        <div className="flex items-center justify-between">
          <p className="text-[8px] font-semibold text-[#111827]">Attendance Trend</p>
          <span className="rounded bg-[#E6F7F9] px-1.5 py-0.5 text-[7px] font-bold text-[#0CA6B7]">
            {Math.round(87 * p)}%
          </span>
        </div>
        <svg viewBox="0 0 200 70" className="mt-1.5 w-full">
          <path d="M0 55 L33 40 L66 46 L100 28 L133 36 L166 22 L200 30 L200 70 L0 70Z" fill="#0CA6B7" opacity={0.12 * p} />
          <polyline
            points="0,55 33,40 66,46 100,28 133,36 166,22 200,30"
            fill="none" stroke="#0CA6B7" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"
            pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p}
          />
        </svg>
        <div className="flex justify-between text-[6px] text-[#8493A7]">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>

      <div className="w-[150px] rounded-md border border-[#E5EAF0] bg-white p-2">
        <p className="text-[8px] font-semibold text-[#111827]">Check-ins</p>
        <ul className="mt-1.5 space-y-1.5">
          {checkInRows.map((r) => (
            <li
              key={r.name}
              className={`flex items-center gap-1.5 rounded px-1.5 py-1 ${show(lt > r.at)} ${
                r.mobile ? "bg-[#E6F7F9]" : "bg-[#F8FAFC]"
              }`}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[7px] font-bold text-[#0CA6B7]">
                {r.name[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[8px] font-semibold text-[#111827]">{r.name}</span>
                <span className="block text-[6px] text-[#8493A7]">
                  {r.time} {r.mobile ? "via app" : ""}
                </span>
              </span>
              {r.mobile && <Smartphone size={9} className="text-[#0CA6B7]" />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const LapLeave = ({ lt }) => {
  const approved = lt >= 4.4;
  const rows = [
    { n: "Karan Mehta", d: "Sick leave · 1 day", at: 0.4 },
    { n: "Anita Rao", d: "Casual leave · 3 days", at: 1.0 },
  ];
  return (
    <div className="h-[160px] rounded-md border border-[#E5EAF0] bg-white p-2">
      <p className="text-[8px] font-semibold text-[#111827]">Leave requests</p>
      <ul className="mt-2 space-y-1.5">
        {rows.map((r) => (
          <li key={r.n} className={`flex items-center gap-2 rounded bg-[#F8FAFC] px-2 py-1.5 ${show(lt > r.at)}`}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[8px] font-bold text-[#0CA6B7]">{r.n[0]}</span>
            <span className="flex-1">
              <span className="block text-[8px] font-semibold text-[#111827]">{r.n}</span>
              <span className="block text-[7px] text-[#8493A7]">{r.d}</span>
            </span>
            <span className="rounded-full bg-green-50 px-1.5 py-0.5 text-[7px] font-semibold text-green-600">Approved</span>
          </li>
        ))}
        <li className={`flex items-center gap-2 rounded bg-[#E6F7F9] px-2 py-1.5 ${show(lt >= 3.4)}`}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[8px] font-bold text-[#0CA6B7]">P</span>
          <span className="flex-1">
            <span className="block text-[8px] font-semibold text-[#111827]">Priya Verma</span>
            <span className="flex items-center gap-1 text-[7px] text-[#536B89]">
              <Smartphone size={8} /> Casual leave · 2 days
            </span>
          </span>
          {approved ? (
            <span className="rounded-full bg-green-50 px-1.5 py-0.5 text-[7px] font-semibold text-green-600">Approved</span>
          ) : (
            <span className={`rounded bg-[#0CA6B7] px-2 py-1 text-[7px] font-semibold text-white transition-transform ${lt >= 4.1 ? "scale-90" : ""}`}>
              Approve
            </span>
          )}
        </li>
      </ul>
    </div>
  );
};

const payrollSteps = [
  ["Attendance synced", 0.25],
  ["Deductions calculated", 0.6],
  ["Payslips generated", 0.95],
];

const LapPayroll = ({ lt }) => {
  const p = clamp((lt - 0.3) / 3.1);
  const done = p >= 1;
  return (
    <div className="flex h-[160px] gap-2">
      <div className="flex-1 rounded-md border border-[#E5EAF0] bg-white p-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[8px] font-semibold text-[#111827]">Monthly payroll</p>
          <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-semibold ${done ? "bg-green-50 text-green-600" : "bg-[#E6F7F9] text-[#0CA6B7]"}`}>
            {done ? "Sent" : "Processing"}
          </span>
        </div>
        <p className="mt-3 text-[22px] font-bold tabular-nums leading-none text-[#111827]">
          {Math.round(248 * p)}
          <span className="ml-1 text-[9px] font-medium text-[#8493A7]">/ 248 payslips</span>
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E5EAF0]">
          <div className="h-full rounded-full bg-[#0CA6B7]" style={{ width: `${p * 100}%` }} />
        </div>
        <p className="mt-2 text-[7px] text-[#8493A7]">Delivered to the employee app on completion</p>
      </div>

      <ul className="w-[150px] space-y-1.5 rounded-md border border-[#E5EAF0] bg-white p-2">
        {payrollSteps.map(([label, at]) => {
          const ok = p >= at;
          return (
            <li key={label} className="flex items-center gap-1.5 rounded bg-[#F8FAFC] px-1.5 py-1.5">
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${ok ? "bg-[#0CA6B7] text-white" : "border border-[#CBD5E1]"}`}>
                {ok && <Check size={8} strokeWidth={3} />}
              </span>
              <span className={`text-[8px] ${ok ? "font-semibold text-[#111827]" : "text-[#8493A7]"}`}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const routes = [
  { name: "Ravi", color: "#0CA6B7", pts: [[20, 130], [80, 100], [140, 110], [210, 70], [300, 50], [370, 40]] },
  { name: "Sanjay", color: "#F59E0B", pts: [[30, 30], [100, 55], [160, 45], [230, 95], [300, 115], [370, 125]] },
  { name: "Neha", color: "#1688B5", pts: [[40, 85], [110, 75], [170, 125], [250, 135], [330, 95], [375, 85]] },
];

const LapField = ({ lt }) => {
  const p = ease(clamp(lt / 3));
  const reached = lt >= 3;
  return (
    <div className="h-[160px] overflow-hidden rounded-md border border-[#E5EAF0] bg-[#F8FAFC]">
      <svg viewBox="0 0 396 160" className="h-full w-full">
        <defs>
          <pattern id="hero-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="#E9EEF4" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="396" height="160" fill="url(#hero-grid)" />
        {routes.map((r) => {
          const [x, y] = pointOnPath(r.pts, p);
          return (
            <g key={r.name}>
              <polyline points={r.pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={r.color} strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="3 5" strokeLinecap="round" />
              <circle cx={x} cy={y} r="8" fill={r.color} opacity="0.2" />
              <circle cx={x} cy={y} r="4" fill={r.color} stroke="#fff" strokeWidth="1.5" />
            </g>
          );
        })}
        <g style={{ opacity: reached ? 1 : 0, transition: "opacity .5s" }}>
          <rect x="262" y="14" width="106" height="20" rx="10" fill="#fff" stroke="#BCE9EC" />
          <text x="315" y="28" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0B7A87">Ravi reached site</text>
        </g>
      </svg>
    </div>
  );
};

const lapBodies = [LapAttendance, LapLeave, LapPayroll, LapField];

const Laptop = ({ t, s, lt }) => {
  const v = liveStats(t);
  const Body = lapBodies[s];
  const stats = [
    { label: "Total Employees", value: "248", tone: "bg-[#E6F7F9]" },
    { label: "Present Today", value: v.present, tone: "bg-[#E8F8F1]" },
    { label: "On Leave", value: "12", tone: "bg-[#FDECEC]" },
    { label: "Pending Requests", value: String(v.pending).padStart(2, "0"), tone: "bg-[#EEF1FB]" },
  ];

  return (
    <div className="absolute left-[80px] top-[100px] w-[540px]">
      <div className="rounded-t-2xl bg-[#1F2A37] p-2 shadow-2xl shadow-[#0CA6B7]/20">
        <div className="flex h-[300px] overflow-hidden rounded-lg bg-white">
          <aside className="w-[104px] shrink-0 bg-[#0E4A55] p-2.5 text-white">
            <div className="mb-3 flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0CA6B7] text-[10px] font-bold">T</span>
              <span className="text-[11px] font-bold tracking-wide">TRAKKO</span>
            </div>
            <ul className="space-y-1">
              {sideMenu.map((m, i) => (
                <li
                  key={m}
                  className={`rounded px-2 py-1.5 text-[9px] transition-colors duration-300 ${
                    i === activeMenu[s] ? "bg-[#0CA6B7] font-semibold" : "text-white/70"
                  }`}
                >
                  {m}
                </li>
              ))}
            </ul>
          </aside>

          <div className="flex-1 bg-[#F8FAFC] p-3">
            <div className="flex items-start justify-between">
              <div key={s} className="tk-fade">
                <p className="text-[12px] font-bold text-[#111827]">{sceneMeta[s].title}</p>
                <p className="text-[8px] text-[#8493A7]">{sceneMeta[s].sub}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-white px-1.5 py-0.5 text-[7px] font-semibold text-[#8493A7] ring-1 ring-[#E5EAF0]">Demo data</span>
                <Bell size={12} className="text-[#536B89]" />
              </div>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {stats.map((st) => (
                <div key={st.label} className={`rounded-md px-2 py-1.5 ${st.tone}`}>
                  <p className="text-[7px] leading-tight text-[#536B89]">{st.label}</p>
                  <p className="mt-0.5 text-[14px] font-bold tabular-nums text-[#111827]">{st.value}</p>
                </div>
              ))}
            </div>

            <div key={s} className="tk-fade mt-2">
              <Body lt={lt} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative -mx-6 h-3.5 rounded-b-[18px] bg-gradient-to-b from-[#D5DBE3] to-[#A9B3C0] shadow-xl">
        <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-[#B9C2CE]" />
      </div>
    </div>
  );
};

/* ---------- Phone scenes ---------- */

const PhCheckIn = ({ lt }) => {
  const scanning = lt >= 1.2 && lt < 2.6;
  const done = lt >= 2.6;
  return (
    <div className="flex flex-col items-center pt-2">
      <div className="relative flex h-16 w-16 items-center justify-center">
        {scanning && (
          <>
            <span className="tk-ring absolute inset-0 rounded-full border-2 border-[#0CA6B7]" />
            <span className="tk-ring absolute inset-0 rounded-full border-2 border-[#0CA6B7]" style={{ animationDelay: ".5s" }} />
          </>
        )}
        <span className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors duration-300 ${done ? "bg-green-500 text-white" : "bg-[#E6F7F9] text-[#0CA6B7]"}`}>
          {done ? <Check size={26} strokeWidth={3} /> : <Fingerprint size={28} strokeWidth={1.5} />}
        </span>
      </div>
      <p className="mt-3 text-[10px] font-semibold text-[#111827]">
        {done ? "Checked in" : scanning ? "Verifying..." : "Tap to check in"}
      </p>
      <p className="mt-0.5 text-[8px] text-[#8493A7]">{done ? "09:05 AM · Head office" : "Geo-verified location"}</p>

      <p className="mt-4 text-[8px] font-medium text-[#8493A7]">This week</p>
      <div className="mt-1.5 flex gap-1.5">
        {["M", "T", "W", "T", "F"].map((d, i) => (
          <span key={i} className={`flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-semibold transition-colors ${i < 4 || done ? "bg-[#0CA6B7] text-white" : "bg-[#E5EAF0] text-[#8493A7]"}`}>
            {d}
          </span>
        ))}
      </div>
    </div>
  );
};

const PhLeave = ({ lt }) => {
  const pressed = lt >= 2.6 && lt < 3.0;
  const sent = lt >= 3.0;
  const approved = lt >= 4.4;
  return (
    <div>
      <p className="text-[10px] font-semibold text-[#111827]">Apply leave</p>
      <div className="mt-2 space-y-1.5">
        {[
          ["Leave type", "Casual leave", 0.5],
          ["Duration", "2 days", 1.3],
        ].map(([label, value, at]) => (
          <div key={label} className="rounded-lg border border-[#E5EAF0] px-2 py-1.5">
            <p className="text-[7px] text-[#8493A7]">{label}</p>
            <p className={`text-[9px] font-medium text-[#111827] ${show(lt > at)}`}>{value}</p>
          </div>
        ))}
      </div>
      <span className={`mt-2.5 flex items-center justify-center gap-1 rounded-lg py-2 text-[9px] font-semibold text-white transition-all duration-200 ${pressed ? "scale-95" : ""} ${sent ? "bg-green-500" : "bg-[#0CA6B7]"}`}>
        {sent ? (<><Check size={10} strokeWidth={3} /> Request sent</>) : "Submit request"}
      </span>
      <p className={`mt-2 flex items-center justify-center gap-1 text-[8px] font-semibold text-green-600 ${show(approved)}`}>
        <Check size={9} strokeWidth={3} /> Approved by HR
      </p>
    </div>
  );
};

const PhPayslip = ({ lt }) => {
  const ready = lt >= 3.4;
  return (
    <div>
      <p className="text-[10px] font-semibold text-[#111827]">My payslip</p>
      {!ready ? (
        <div className="mt-3 space-y-2">
          <div className="h-3 w-2/3 animate-pulse rounded bg-[#E5EAF0]" />
          <div className="h-12 animate-pulse rounded-lg bg-[#F1F5F9]" />
          <p className="text-center text-[8px] text-[#8493A7]">Payroll is running...</p>
        </div>
      ) : (
        <div className="tk-fade mt-3 rounded-xl border border-[#BCE9EC] bg-[#F0FBFC] p-2.5">
          <p className="flex items-center gap-1 text-[8px] font-semibold text-[#0B7A87]">
            <FileText size={10} /> Payslip ready
          </p>
          <p className="mt-1.5 text-[7px] text-[#8493A7]">Net pay</p>
          <p className="text-[15px] font-bold text-[#111827]">₹ 42,500</p>
          <span className="mt-2 block rounded-md bg-[#0CA6B7] py-1.5 text-center text-[8px] font-semibold text-white">
            Download PDF
          </span>
        </div>
      )}
    </div>
  );
};

const phoneRoute = [[10, 78], [35, 58], [60, 62], [85, 38], [108, 24]];

const PhField = ({ lt }) => {
  const p = ease(clamp(lt / 3));
  const reached = lt >= 3;
  const [x, y] = pointOnPath(phoneRoute, p);
  return (
    <div>
      <p className="text-[10px] font-semibold text-[#111827]">Site visit</p>
      <div className="mt-2 overflow-hidden rounded-lg border border-[#E5EAF0] bg-[#F8FAFC]">
        <svg viewBox="0 0 120 90" className="block w-full">
          <polyline points={phoneRoute.map((q) => q.join(",")).join(" ")} fill="none" stroke="#0CA6B7" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="108" cy="24" r="4" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          {reached && <circle cx="108" cy="24" r="8" fill="#0CA6B7" opacity="0.2" className="tk-live-svg" />}
          <circle cx={x} cy={y} r="3.5" fill="#0CA6B7" stroke="#fff" strokeWidth="1.2" />
        </svg>
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-[#F8FAFC] px-2 py-1.5">
        <MapPin size={11} className={reached ? "text-green-600" : "text-[#0CA6B7]"} />
        <span className="flex-1">
          <span className="block text-[8px] font-semibold text-[#111827]">{reached ? "Reached client site" : "On route to client"}</span>
          <span className="block text-[7px] text-[#8493A7]">{reached ? "12:34 PM · Location shared" : "Sharing live location"}</span>
        </span>
      </div>
    </div>
  );
};

const phBodies = [PhCheckIn, PhLeave, PhPayslip, PhField];
const phTabs = [Fingerprint, CalendarPlus, FileText, MapPin];

const Phone = ({ s, lt, className = "absolute left-0 top-[170px]" }) => {
  const Body = phBodies[s];
  return (
    <div className={`${className} h-[300px] w-[148px] rounded-[26px] bg-[#111827] p-1.5 shadow-2xl shadow-[#0E4A55]/30`}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-[21px] bg-white pt-6">
        <div className="absolute left-1/2 top-1.5 h-3 w-14 -translate-x-1/2 rounded-full bg-[#111827]" />
        <div className="flex items-center gap-1.5 px-3">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0CA6B7] text-[8px] font-bold text-white">T</span>
          <span className="text-[10px] font-bold text-[#111827]">TRAKKO</span>
        </div>

        <div key={s} className="tk-fade flex-1 px-3 pt-3">
          <Body lt={lt} />
        </div>

        <div className="flex items-center justify-around border-t border-[#E5EAF0] py-1.5">
          {phTabs.map((I, i) => (
            <span key={i} className={`flex h-6 w-6 items-center justify-center rounded-lg transition-colors duration-300 ${i === s ? "bg-[#E6F7F9] text-[#0CA6B7]" : "text-[#9AA7B8]"}`}>
              <I size={13} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- Phone <-> laptop sync beam ---------- */

const beamPlan = [
  { at: 2.5, dir: 1 },
  { at: 2.5, dir: 1 },
  { at: 3.0, dir: -1 },
  { at: 2.5, dir: 1 },
];

const Beam = ({ s, lt }) => {
  const { at, dir } = beamPlan[s];
  const b = (lt - at) / 0.8;
  if (b < 0 || b > 1.25) return null;
  const from = dir === 1 ? 146 : 330;
  const to = dir === 1 ? 330 : 146;
  return [0, 0.12, 0.24].map((off, i) => {
    const k = b - off;
    if (k < 0 || k > 1) return null;
    return (
      <span
        key={i}
        className="absolute z-30 h-2 w-2 rounded-full bg-[#0CA6B7]"
        style={{
          left: from + (to - from) * k,
          top: 268,
          opacity: 1 - i * 0.3,
          boxShadow: "0 0 10px 3px rgba(12,166,183,.45)",
        }}
      />
    );
  });
};

/* ---------- Floating cards ---------- */

const FloatCard = ({ icon: Icon, active, children, className = "" }) => (
  <div
    className={`absolute flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-[13px] font-semibold leading-tight text-[#111827] shadow-lg shadow-[#0CA6B7]/15 transition-all duration-500 ${
      active ? "scale-105 ring-2 ring-[#0CA6B7]" : "ring-1 ring-[#E5EAF0]"
    } ${className}`}
  >
    <Icon size={26} strokeWidth={1.6} className="shrink-0 text-[#0CA6B7]" />
    <span>{children}</span>
  </div>
);

const Worker = () => (
  <svg viewBox="0 0 48 48" className="h-full w-full">
    <rect width="48" height="48" fill="#D9F3F5" />
    <circle cx="24" cy="26" r="9" fill="#C98F6B" />
    <path d="M6 48c2-10 10-14 18-14s16 4 18 14z" fill="#F4C20D" />
    <path d="M14 22c0-8 5-12 10-12s10 4 10 12z" fill="#F4C20D" />
    <rect x="12" y="21" width="24" height="3" rx="1.5" fill="#E0A800" />
  </svg>
);

/* ---------- Compact visual for small screens ---------- */

const MOBILE_MAX = 480; // below this width the full laptop scene is too small to read
const sceneIcons = [Users, CalendarDays, IndianRupee, MapPin];

const StatTile = ({ icon: Icon, label, value }) => (
  <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-[#E5EAF0]">
    <span className="flex items-center gap-1.5 text-[11px] text-[#8493A7]">
      <Icon size={13} className="text-[#0CA6B7]" />
      {label}
    </span>
    <span className="mt-1 block text-2xl font-bold tabular-nums leading-none text-[#111827]">{value}</span>
  </div>
);

const MobileVisual = ({ width, t, s, lt }) => {
  const v = liveStats(t);
  const SceneIcon = sceneIcons[s];
  const phoneScale = clamp((width - 32 - 12 - 120) / 148, 1, 1.25);

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#D6F3F6] to-[#EEFAFB] p-4">
      <div className="flex items-stretch gap-3">
        <div className="shrink-0" style={{ width: 148 * phoneScale, height: 300 * phoneScale }}>
          <div className="origin-top-left" style={{ width: 148, height: 300, transform: `scale(${phoneScale})` }}>
            <Phone s={s} lt={lt} className="relative" />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
          <StatTile icon={Users} label="Present today" value={v.present} />
          <StatTile icon={CalendarDays} label="Pending requests" value={String(v.pending).padStart(2, "0")} />
          <div key={s} className="tk-fade rounded-xl bg-white p-3 shadow-md ring-2 ring-[#0CA6B7]">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0B7A87]">
              <SceneIcon size={14} className="shrink-0" />
              {sceneMeta[s].title}
            </span>
            <span className="mt-1 block text-[11px] leading-4 text-[#536B89]">{sceneMeta[s].sub}</span>
          </div>
        </div>
      </div>

      <div key={`c${s}`} className="tk-fade mt-3 flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-center text-xs font-medium text-[#0B7A87] ring-1 ring-[#BCE9EC]">
        <Smartphone size={14} className="shrink-0" />
        <span>{captions[s]}</span>
      </div>
      <p className="mt-2 text-center text-[10px] text-[#8493A7]">Illustrative demo data</p>
    </div>
  );
};

/* ---------- Product visual (all built in code) ---------- */

const W = 640;
const H = 540;

const ProductVisual = () => {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const fit = () => setWidth(el.clientWidth);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setT(SCENE - 0.5);
    }
  }, []);

  useEffect(() => {
    if (reduced || !visible) return undefined;
    const id = setInterval(() => setT((v) => (v + TICK) % TOTAL), TICK * 1000);
    return () => clearInterval(id);
  }, [reduced, visible]);

  const s = Math.min(SCENES - 1, Math.floor(t / SCENE));
  const lt = t - s * SCENE;
  const scale = Math.min(1, width / W);
  const wide = width >= MOBILE_MAX;

  return (
    <div ref={wrapRef} className="w-full">
      <style>{`
        @keyframes tk-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes tk-ring{from{transform:scale(1);opacity:.7}to{transform:scale(1.8);opacity:0}}
        .tk-fade{animation:tk-fade .4s ease-out}
        .tk-ring{animation:tk-ring 1s ease-out infinite}
        .tk-live-svg{transform-box:fill-box;transform-origin:center;animation:tk-ring 1.4s ease-out infinite}
        @media (prefers-reduced-motion: reduce){.tk-fade,.tk-ring,.tk-live-svg{animation:none}}
      `}</style>

      {!wide && <MobileVisual width={width} t={t} s={s} lt={lt} />}
      {wide && (
      <div className="mx-auto" style={{ width: W * scale, height: H * scale }}>
        <div className="relative origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          <div className="absolute inset-x-6 top-16 h-[420px] rounded-[48px] bg-gradient-to-br from-[#D6F3F6] to-[#EEFAFB]" />

          <svg className="absolute left-[40px] top-[60px]" width="200" height="90" viewBox="0 0 200 90" fill="none" aria-hidden="true">
            <path d="M12 70 C 50 85, 90 60, 150 62" stroke="#0CA6B7" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round" />
            <circle cx="12" cy="70" r="5" fill="#0CA6B7" />
          </svg>
          <div className="absolute left-[170px] top-[6px] flex flex-col items-center">
            <div className="h-[70px] w-[70px] overflow-hidden rounded-full border-4 border-[#0CA6B7] bg-white shadow-lg">
              <Worker />
            </div>
            <div className="-mt-1 h-3 w-3 rotate-45 bg-[#0CA6B7]" />
          </div>

          <Laptop t={t} s={s} lt={lt} />
          <Phone s={s} lt={lt} />
          <Beam s={s} lt={lt} />

          <FloatCard icon={Users} active={s === 3} className="left-[270px] top-[20px]">Field Workforce<br />Tracking</FloatCard>
          <FloatCard icon={CalendarDays} active={s <= 1} className="right-0 top-[44px]">Attendance<br />&amp; Leave</FloatCard>
          <FloatCard icon={IndianRupee} active={s === 2} className="right-[-6px] top-[250px]">Payroll &amp;<br />Compliance</FloatCard>
          <FloatCard icon={BarChart3} className="right-[10px] top-[430px]">Reports &amp;<br />Analytics</FloatCard>

          <div key={s} className="tk-fade absolute left-[165px] top-[466px] flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[11px] font-medium text-[#0B7A87] shadow-md ring-1 ring-[#BCE9EC]">
            <Smartphone size={13} />
            {captions[s]}
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

/* ---------- Hero ---------- */

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-[#E3F6F8]">
    <svg
      className="pointer-events-none absolute bottom-0 left-0 w-full text-[#0CA6B7]/10"
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path fill="currentColor" d="M0 90 C 300 20, 600 160, 900 90 S 1300 20, 1440 70 V160 H0Z" />
    </svg>

    <div className="relative mx-auto grid w-full max-w-[1300px] items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-6 lg:px-8 lg:py-14 [&>*]:min-w-0">
      {/* Left */}
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3 py-1.5 text-xs font-medium text-[#111827] shadow-sm sm:text-[13px]">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E6F7F9] text-[#0CA6B7]">
            <Zap size={12} />
          </span>
          Smart HRMS &amp; Workforce Management
        </span>

        <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0F1B2D] sm:text-4xl md:text-5xl xl:text-[56px]">
          Manage Your
          <span className="block text-[#0CA6B7]">Workforce Smarter</span>
          <span className="relative inline-block">
            With TRAKKO
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6 C 50 1, 130 1, 198 5" fill="none" stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-7 sm:text-[15px] text-[#536B89]">
          A complete HRMS to manage employees, attendance, payroll, leave,
          expenses and your field workforce, all in one powerful platform.
        </p>

        <ul className="mt-5 grid max-w-md grid-cols-1 gap-2 sm:grid-cols-2">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-[13px] font-medium text-[#111827] shadow-sm ring-1 ring-[#E5EAF0]"
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-white">
                <Check size={10} strokeWidth={3} />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/book-a-demo"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/25 transition-colors hover:bg-[#098C9B]"
          >
            Book a Demo
            <ArrowUpRight size={16} />
          </Link>
          <Link
            to="/features"
            className="inline-flex items-center justify-center rounded-lg border border-[#0CA6B7] bg-white px-5 py-3 text-sm font-semibold text-[#0CA6B7] transition-colors hover:bg-[#F0FBFC]"
          >
            Explore Features
          </Link>
        </div>
      </div>

      {/* Right: product visual built entirely in code */}
      <ProductVisual />
    </div>
  </section>
);

export default Hero;