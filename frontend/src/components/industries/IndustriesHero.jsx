import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Factory,
  Fingerprint,
  MapPin,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";

/* ---------- Static content ---------- */

const industries = [
  {
    id: "corporate",
    icon: Building2,
    name: "Corporate",
    iconBg: "bg-[#EAF9FA]",
    iconText: "text-[#0CA6B7]",
    title: "Office teams, one dashboard",
    sub: "Attendance, payroll and HR in one place",
    caption: "Check in on the app, the dashboard updates instantly",
    stats: [
      { label: "Employees", to: 248 },
      { label: "Present today", to: 216 },
      { label: "Payslips ready", to: 248 },
    ],
    phone: { icon: Fingerprint, action: "Check in", done: "Checked in · 09:05" },
  },
  {
    id: "retail",
    icon: ShoppingBag,
    name: "Retail",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    title: "Store shifts, planned in minutes",
    sub: "Rosters across every store location",
    caption: "Shifts planned centrally, staff see them on their phone",
    stats: [
      { label: "Stores", to: 12 },
      { label: "Staff on shift", to: 164 },
      { label: "Shifts covered", to: 98, suffix: "%" },
    ],
    phone: { icon: CalendarDays, action: "Swap shift", done: "Swap approved" },
  },
  {
    id: "manufacturing",
    icon: Factory,
    name: "Manufacturing",
    iconBg: "bg-sky-50",
    iconText: "text-[#1688B5]",
    title: "Plant shifts and overtime",
    sub: "Timesheets that sync themselves",
    caption: "Clock in at the gate, timesheets sync to payroll",
    stats: [
      { label: "Departments", to: 8 },
      { label: "Workers on shift", to: 420 },
      { label: "Overtime hrs", to: 36 },
    ],
    phone: { icon: Clock, action: "Clock in · Shift B", done: "Overtime logged" },
  },
  {
    id: "logistics",
    icon: Truck,
    name: "Logistics",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    title: "Field teams on the move",
    sub: "Live routes and delivery status",
    caption: "Drivers share live location, ops sees every delivery",
    stats: [
      { label: "Vehicles", to: 24 },
      { label: "Active routes", to: 18 },
      { label: "On-time", to: 94, suffix: "%" },
    ],
    phone: { icon: MapPin, action: "Delivery #482", done: "Delivered · Signed" },
  },
];

const highlights = [
  { icon: Users, text: "Solutions for office and field teams" },
  { icon: Building2, text: "Centralized employee management" },
  { icon: CheckCircle2, text: "Simplified workforce operations" },
];

/* ---------- Timeline helpers ---------- */

const SCENE = 5; // seconds per scene
const SCENES = industries.length;
const TOTAL = SCENE * SCENES;
const TICK = 0.1;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const show = (on) =>
  `transition-all duration-500 ${
    on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
  }`;

const pointOnPath = (pts, p) => {
  const segs = pts.slice(1).map((pt, i) => {
    const [x0, y0] = pts[i];
    return {
      x0,
      y0,
      dx: pt[0] - x0,
      dy: pt[1] - y0,
      len: Math.hypot(pt[0] - x0, pt[1] - y0),
    };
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

/* ---------- Scene 1: Corporate ---------- */

const weekBars = [
  { d: "Mon", v: 70 },
  { d: "Tue", v: 82 },
  { d: "Wed", v: 76 },
  { d: "Thu", v: 90 },
  { d: "Fri", v: 84 },
];

const checkIns = [
  { n: "Amit P.", time: "09:02", at: 0.7 },
  { n: "Neha S.", time: "09:03", at: 1.3 },
  { n: "Rahul S.", time: "09:05", at: 2.6, app: true },
];

const SceneCorporate = ({ lt }) => (
  <div className="flex h-[170px] gap-2">
    <div className="flex flex-1 flex-col rounded-xl border border-[#E5EAF0] bg-white p-2.5">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-[#111827]">Weekly attendance</p>
        <span className="rounded bg-[#E6F7F9] px-1.5 py-0.5 text-[9px] font-bold text-[#0CA6B7]">
          {Math.round(87 * ease(clamp(lt / 2.5)))}%
        </span>
      </div>
      <div className="mt-2 flex flex-1 items-end gap-2">
        {weekBars.map((b, i) => {
          const h = b.v * ease(clamp((lt - 0.2 - i * 0.2) / 0.9));
          return (
            <div key={b.d} className="flex flex-1 flex-col items-center justify-end gap-1">
              <div className="flex h-[92px] w-full items-end rounded-md bg-[#F1F5F9]">
                <div
                  className="w-full rounded-md bg-gradient-to-t from-[#0CA6B7] to-[#4CC9D6]"
                  style={{ height: `${h}%` }}
                />
              </div>
              <span className="text-[8px] text-[#8493A7]">{b.d}</span>
            </div>
          );
        })}
      </div>
    </div>

    <div className="flex w-[128px] shrink-0 flex-col rounded-xl border border-[#E5EAF0] bg-white p-2.5">
      <p className="text-[10px] font-semibold text-[#111827]">Check-ins</p>
      <ul className="mt-2 space-y-1.5">
        {checkIns.map((r) => (
          <li
            key={r.n}
            className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${show(lt > r.at)} ${
              r.app ? "bg-[#E6F7F9]" : "bg-[#F8FAFC]"
            }`}
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[8px] font-bold text-[#0CA6B7]">
              {r.n[0]}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[9px] font-semibold text-[#111827]">{r.n}</span>
              <span className="block text-[7px] text-[#8493A7]">
                {r.time}
                {r.app ? " · via app" : ""}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <span
        className={`mt-auto rounded-full bg-green-50 px-2 py-1 text-center text-[8px] font-semibold text-green-600 ${show(
          lt > 3.4
        )}`}
      >
        Payroll ready
      </span>
    </div>
  </div>
);

/* ---------- Scene 2: Retail ---------- */

const rosterStores = ["Indore", "Bhopal", "Pune"];
const rosterShifts = ["Morning", "Evening", "Night"];
const rosterCounts = [
  [12, 9, 4],
  [10, 8, 3],
  [14, 11, 5],
];
const shiftTone = [
  "bg-[#E6F7F9] text-[#0B7A87]",
  "bg-amber-50 text-amber-700",
  "bg-sky-50 text-[#1688B5]",
];

const SceneRetail = ({ lt }) => {
  const cover = ease(clamp((lt - 0.5) / 3));
  return (
    <div className="h-[170px] rounded-xl border border-[#E5EAF0] bg-white p-2.5">
      <div className="grid grid-cols-[52px_repeat(3,1fr)] gap-1.5">
        <span />
        {rosterShifts.map((c) => (
          <span key={c} className="text-center text-[8px] font-semibold text-[#8493A7]">
            {c}
          </span>
        ))}
        {rosterStores.map((store, r) => (
          <div key={store} className="contents">
            <span className="flex items-center text-[9px] font-semibold text-[#111827]">{store}</span>
            {rosterShifts.map((_, c) => {
              const on = lt > 0.4 + (r * 3 + c) * 0.25;
              return (
                <span
                  key={c}
                  className={`flex h-[26px] items-center justify-center rounded-md text-[10px] font-bold transition-all duration-500 ${
                    on ? `${shiftTone[c]} scale-100 opacity-100` : "scale-90 bg-[#F1F5F9] opacity-60"
                  }`}
                >
                  {on ? rosterCounts[r][c] : ""}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-2.5">
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-semibold text-[#111827]">Shifts covered</span>
          <span className="font-bold tabular-nums text-[#0CA6B7]">{Math.round(98 * cover)}%</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#E5EAF0]">
          <div className="h-full rounded-full bg-[#0CA6B7]" style={{ width: `${cover * 98}%` }} />
        </div>
      </div>
    </div>
  );
};

/* ---------- Scene 3: Manufacturing ---------- */

const plantShifts = [
  { label: "Shift A", time: "06–14", v: 92 },
  { label: "Shift B", time: "14–22", v: 88 },
  { label: "Shift C", time: "22–06", v: 76 },
];

const SceneManufacturing = ({ lt }) => (
  <div className="flex h-[170px] flex-col gap-2">
    <ul className="flex-1 space-y-2 rounded-xl border border-[#E5EAF0] bg-white p-2.5">
      {plantShifts.map((s, i) => {
        const w = s.v * ease(clamp((lt - 0.3 - i * 0.4) / 1.2));
        return (
          <li key={s.label}>
            <div className="flex items-center justify-between text-[9px]">
              <span className="font-semibold text-[#111827]">
                {s.label} <span className="font-normal text-[#8493A7]">· {s.time}</span>
              </span>
              <span className="font-bold tabular-nums text-[#1688B5]">{Math.round(w)}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#E5EAF0]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1688B5] to-[#0CA6B7]"
                style={{ width: `${w}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-xl border border-[#E5EAF0] bg-white px-2.5 py-1.5">
        <p className="text-[8px] text-[#8493A7]">Overtime this week</p>
        <p className="text-sm font-bold tabular-nums text-[#111827]">
          {Math.round(36 * ease(clamp((lt - 1) / 2.5)))}
          <span className="ml-0.5 text-[9px] font-medium text-[#8493A7]">hrs</span>
        </p>
      </div>
      <div className={`flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-white px-2.5 py-1.5 ${show(lt > 3)}`}>
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-white">
          <Check size={9} strokeWidth={3} />
        </span>
        <span className="text-[9px] font-semibold text-[#111827]">Timesheets synced</span>
      </div>
    </div>
  </div>
);

/* ---------- Scene 4: Logistics ---------- */

const truckRoutes = [
  { name: "Truck 12", color: "#0CA6B7", pts: [[20, 140], [90, 110], [150, 120], [220, 70], [330, 45]] },
  { name: "Van 07", color: "#F59E0B", pts: [[30, 40], [100, 60], [170, 50], [240, 100], [330, 130]] },
];

const SceneLogistics = ({ lt }) => {
  const p = ease(clamp(lt / 3.5));
  const reached = lt >= 3.5;
  return (
    <div className="h-[170px] overflow-hidden rounded-xl border border-[#E5EAF0] bg-[#F8FAFC]">
      <svg viewBox="0 0 360 170" className="h-full w-full">
        <defs>
          <pattern id="ind-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="#E9EEF4" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="170" fill="url(#ind-grid)" />
        {truckRoutes.map((r) => {
          const [x, y] = pointOnPath(r.pts, p);
          const end = r.pts[r.pts.length - 1];
          return (
            <g key={r.name}>
              <polyline
                points={r.pts.map((q) => q.join(",")).join(" ")}
                fill="none"
                stroke={r.color}
                strokeOpacity="0.45"
                strokeWidth="1.8"
                strokeDasharray="3 5"
                strokeLinecap="round"
              />
              <circle cx={end[0]} cy={end[1]} r="5" fill="#fff" stroke={r.color} strokeWidth="1.8" />
              <circle cx={x} cy={y} r="9" fill={r.color} opacity="0.2" />
              <circle cx={x} cy={y} r="4.5" fill={r.color} stroke="#fff" strokeWidth="1.5" />
              <text x={x + 9} y={y - 8} fontSize="8" fontWeight="600" fill="#334155">
                {r.name}
              </text>
            </g>
          );
        })}
        <g style={{ opacity: reached ? 1 : 0, transition: "opacity .5s" }}>
          <rect x="214" y="12" width="132" height="22" rx="11" fill="#fff" stroke="#BCE9EC" />
          <text x="280" y="27" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0B7A87">
            2 deliveries completed
          </text>
        </g>
      </svg>
    </div>
  );
};

const sceneBodies = [SceneCorporate, SceneRetail, SceneManufacturing, SceneLogistics];

/* ---------- Phone ---------- */

const Phone = ({ s, lt }) => {
  const ph = industries[s].phone;
  const Icon = ph.icon;
  const done = lt >= 2.6;
  return (
    <div className="h-[214px] w-[116px] rounded-[22px] bg-[#111827] p-1.5 shadow-2xl shadow-[#0E4A55]/30">
      <div className="relative flex h-full flex-col items-center overflow-hidden rounded-[17px] bg-white px-2 pt-5">
        <div className="absolute left-1/2 top-1 h-2.5 w-10 -translate-x-1/2 rounded-full bg-[#111827]" />
        <div className="flex items-center gap-1 self-start">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded bg-[#0CA6B7] text-[7px] font-bold text-white">
            T
          </span>
          <span className="text-[8px] font-bold text-[#111827]">TRAKKO</span>
        </div>

        <div key={s} className="tk-fade mt-4 flex flex-col items-center">
          <div className="relative flex h-14 w-14 items-center justify-center">
            {!done && lt > 0.8 && (
              <span className="tk-ring absolute inset-0 rounded-full border-2 border-[#0CA6B7]" />
            )}
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 ${
                done ? "bg-green-500 text-white" : "bg-[#E6F7F9] text-[#0CA6B7]"
              }`}
            >
              {done ? <Check size={22} strokeWidth={3} /> : <Icon size={22} strokeWidth={1.7} />}
            </span>
          </div>
          <p className="mt-2 text-center text-[9px] font-semibold leading-tight text-[#111827]">{ph.action}</p>
          <p
            className={`mt-1 text-center text-[8px] font-semibold leading-tight ${
              done ? "text-green-600" : "text-[#8493A7]"
            }`}
          >
            {done ? ph.done : "Tap to confirm"}
          </p>
        </div>

        <div className="mt-auto flex w-full justify-center gap-1.5 pb-2">
          {industries.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === s ? "w-4 bg-[#0CA6B7]" : "w-1.5 bg-[#DCE5ED]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- Animated visual ---------- */

const statTone = ["bg-[#E6F7F9]", "bg-[#E8F8F1]", "bg-[#EEF1FB]"];

const IndustryVisual = () => {
  const wrapRef = useRef(null);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.1,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setT(SCENE - 0.3);
    }
  }, []);

  useEffect(() => {
    if (reduced || !visible || hovered) return undefined;
    const id = setInterval(() => setT((v) => (v + TICK) % TOTAL), TICK * 1000);
    return () => clearInterval(id);
  }, [reduced, visible, hovered]);

  const s = Math.min(SCENES - 1, Math.floor(t / SCENE));
  const lt = t - s * SCENE;
  const active = industries[s];
  const ActiveIcon = active.icon;
  const Body = sceneBodies[s];
  const countP = ease(clamp(lt / 2));

  const jumpTo = (i) => setT(i * SCENE + (reduced ? SCENE - 0.3 : 0.01));

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative"
    >
      <style>{`
        @keyframes tk-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes tk-ring{from{transform:scale(1);opacity:.7}to{transform:scale(1.7);opacity:0}}
        @keyframes tk-pulse{0%,100%{opacity:1}50%{opacity:.35}}
        .tk-fade{animation:tk-fade .4s ease-out}
        .tk-ring{animation:tk-ring 1s ease-out infinite}
        .tk-pulse{animation:tk-pulse 1.4s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.tk-fade,.tk-ring,.tk-pulse{animation:none}}
      `}</style>

      {/* Floating active-industry card */}
      <div
        key={`f${s}`}
        className="tk-fade absolute -right-1 -top-4 z-20 hidden items-center gap-2.5 rounded-xl bg-white px-3 py-2 shadow-lg shadow-[#0CA6B7]/15 ring-2 ring-[#0CA6B7] sm:flex"
      >
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${active.iconBg} ${active.iconText}`}>
          <ActiveIcon size={18} />
        </span>
        <span className="text-xs font-bold leading-tight text-[#111827]">
          {active.name}
          <span className="block text-[10px] font-medium text-[#536B89]">Workforce</span>
        </span>
      </div>

      <div className="relative overflow-visible rounded-[28px] bg-gradient-to-br from-[#D6F3F6] via-[#E8F8FA] to-[#F3FCFD] p-4 sm:p-6">
        {/* Live chip */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0B7A87] shadow-sm ring-1 ring-[#BCE9EC]">
          <span className="tk-pulse h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
          Live workforce view
        </div>

        {/* Window + phone */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-2xl shadow-[#0CA6B7]/15 sm:mr-[88px]">
            {/* window bar */}
            <div className="flex items-center gap-2 border-b border-[#E5EAF0] bg-[#F8FAFC] px-3 py-2">
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-[#F87171]" />
                <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
                <span className="h-2 w-2 rounded-full bg-[#34D399]" />
              </span>
              <span className="ml-1 flex-1 truncate text-[10px] font-semibold text-[#536B89]">
                TRAKKO · {active.name}
              </span>
              <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-semibold text-[#8493A7] ring-1 ring-[#E5EAF0]">
                Demo data
              </span>
            </div>

            <div className="p-3 sm:pr-6">
              <div key={`t${s}`} className="tk-fade">
                <p className="text-sm font-bold text-[#111827]">{active.title}</p>
                <p className="text-[10px] text-[#8493A7]">{active.sub}</p>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {active.stats.map((st, i) => (
                  <div key={st.label} className={`rounded-lg px-2 py-1.5 ${statTone[i]}`}>
                    <p className="truncate text-[8px] leading-tight text-[#536B89]">{st.label}</p>
                    <p className="mt-0.5 text-base font-bold tabular-nums text-[#111827]">
                      {Math.round(st.to * countP)}
                      {st.suffix || ""}
                    </p>
                  </div>
                ))}
              </div>

              <div key={`b${s}`} className="tk-fade mt-2.5">
                <Body lt={lt} />
              </div>
            </div>
          </div>

          {/* Overlapping phone */}
          <div className="absolute bottom-4 right-0 z-10 hidden sm:block">
            <Phone s={s} lt={lt} />
          </div>
        </div>

        {/* Caption */}
        <div
          key={`c${s}`}
          className="tk-fade mt-4 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[11px] font-medium text-[#0B7A87] shadow-sm ring-1 ring-[#BCE9EC] sm:w-fit"
        >
          <CheckCircle2 size={14} className="shrink-0 text-[#0CA6B7]" />
          <span>{active.caption}</span>
        </div>

        {/* Industry chapters with progress */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {industries.map((item, i) => {
            const Icon = item.icon;
            const isActive = i === s;
            const fill = i < s ? 100 : isActive ? (lt / SCENE) * 100 : 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(i)}
                aria-pressed={isActive}
                className={`relative flex items-center gap-2 overflow-hidden rounded-xl border px-2.5 py-2 text-left transition-all duration-200 ${
                  isActive
                    ? "border-[#0CA6B7] bg-white shadow-sm"
                    : "border-transparent bg-white/60 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isActive ? "bg-[#0CA6B7] text-white" : `${item.iconBg} ${item.iconText}`
                  }`}
                >
                  <Icon size={14} />
                </span>
                <span className="min-w-0 truncate text-[11px] font-bold text-[#111827]">{item.name}</span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E5EAF0]">
                  <span className="block h-full bg-[#0CA6B7]" style={{ width: `${fill}%` }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------- Industries Hero ---------- */

const IndustriesHero = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-6 sm:pb-14 sm:pt-8 lg:pb-16 lg:pt-10">
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-32 h-96 w-96 rounded-full bg-[#1688B5]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 [&>*]:min-w-0">
          {/* Left Content */}
          <div className="w-full min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:px-4 sm:py-1.5 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              Industries We Serve
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-[44px]">
              Workforce Management for{" "}
              <span className="relative inline-block max-w-full text-[#0CA6B7]">
                Every Industry
                <svg
                  viewBox="0 0 260 12"
                  className="mt-0.5 h-2.5 w-full"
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
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#536B89] sm:text-base sm:leading-7">
              Every industry has different workforce challenges. TRAKKO helps
              businesses manage employees, attendance, payroll and daily
              operations through one centralized platform.
            </p>

            {/* Highlights */}
            <div className="mt-5 grid grid-cols-1 gap-2">
              {highlights.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3 py-2"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F9] text-[#0CA6B7]">
                    <Icon size={15} />
                  </span>
                  <span className="min-w-0 break-words text-xs font-semibold text-[#334155] sm:text-sm">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats strip */}
            <div className="mt-5 grid max-w-md grid-cols-3 divide-x divide-[#E5EAF0] rounded-xl border border-[#E5EAF0] bg-white py-2.5 shadow-sm">
              {[
                ["4+", "Industries"],
                ["Office + Field", "Teams covered"],
                ["1", "Platform"],
              ].map(([v, l]) => (
                <div key={l} className="px-3 text-center">
                  <p className="text-sm font-extrabold text-[#0CA6B7] sm:text-base">{v}</p>
                  <p className="text-[10px] text-[#536B89] sm:text-[11px]">{l}</p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-3.5">
              <a
                href="/book-a-demo"
                className="primary-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-xs sm:gap-2 sm:text-sm"
              >
                Book a Demo
                <ArrowRight size={16} className="shrink-0" />
              </a>
              <a
                href="/contact"
                className="outline-btn inline-flex items-center justify-center whitespace-nowrap text-xs sm:text-sm"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right: animated video-style visual */}
          <IndustryVisual />
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;