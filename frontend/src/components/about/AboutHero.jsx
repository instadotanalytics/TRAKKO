import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CheckCircle2,
  FileText,
  IndianRupee,
  MapPin,
  Users,
  Target,
  ShieldCheck,
} from "lucide-react";

/* ---------- Static content ---------- */

const pillars = [
  {
    id: "people",
    number: "01",
    icon: Users,
    title: "People Management",
    subtitle: "Keep employee information organized.",
    accentBg: "bg-[#EAF9FA]",
    accentText: "text-[#0CA6B7]",
    tags: ["Employee Profiles", "Departments & Roles", "Document Records"],
    metricLabel: "Centralized Directory",
    metricValue: "100% Unified",
  },
  {
    id: "efficiency",
    number: "02",
    icon: Target,
    title: "Operational Efficiency",
    subtitle: "Bring everyday workforce activities together.",
    accentBg: "bg-sky-50",
    accentText: "text-[#1688B5]",
    tags: ["Attendance & Shifts", "Payroll Sync", "Field Visibility"],
    metricLabel: "Connected Modules",
    metricValue: "All-in-One Hub",
  },
  {
    id: "workflows",
    number: "03",
    icon: ShieldCheck,
    title: "Organized Workflows",
    subtitle: "Support structured HR processes.",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-600",
    tags: ["Leave Approvals", "Expense Tracking", "Audit-Ready Logs"],
    metricLabel: "Approval Pipeline",
    metricValue: "Clear & Traceable",
  },
];

/* ---------- Timeline helpers ---------- */

const SCENE = 5;
const SCENES = pillars.length;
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

/* ---------- Scene 1: People Management ---------- */

const employees = [
  { n: "Amit Patel", r: "Sales · Manager", at: 0.4 },
  { n: "Neha Sharma", r: "HR · Executive", at: 1.1 },
  { n: "Rahul Singh", r: "Field · Supervisor", at: 1.8 },
];

const ScenePeople = ({ lt }) => {
  const p = ease(clamp(lt / 3));
  return (
    <div className="flex h-[160px] gap-3">
      <ul className="flex-1 space-y-1.5 rounded-xl border border-slate-100 bg-white p-2.5 shadow-sm">
        {employees.map((e) => (
          <li
            key={e.n}
            className={`flex items-center gap-2.5 rounded-lg bg-slate-50 px-2.5 py-2 ${show(
              lt > e.at
            )}`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6F7F9] text-[11px] font-bold text-[#0CA6B7]">
              {e.n[0]}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-[#111827]">
                {e.n}
              </span>
              <span className="block truncate text-[10px] text-[#8493A7]">
                {e.r}
              </span>
            </span>
            <span
              className={`flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 text-[9px] font-semibold text-emerald-600 ring-1 ring-emerald-100 ${show(
                lt > e.at + 0.9
              )}`}
            >
              <FileText size={9} /> Docs
            </span>
          </li>
        ))}
      </ul>

      <div className="flex w-[110px] shrink-0 flex-col justify-between rounded-xl border border-slate-100 bg-white p-2.5 shadow-sm">
        <p className="text-[10px] font-semibold leading-tight text-[#536B89]">
          Directory
        </p>
        <p className="text-3xl font-extrabold tabular-nums leading-none text-[#111827]">
          {Math.round(248 * p)}
        </p>
        <div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#0CA6B7]"
              style={{ width: `${p * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- Scene 2: Operational Efficiency ---------- */

const hubNodes = [
  { label: "Attendance", icon: CalendarDays, x: 17, y: 20, at: 0.3 },
  { label: "Payroll", icon: IndianRupee, x: 83, y: 20, at: 0.9 },
  { label: "Field Team", icon: MapPin, x: 17, y: 80, at: 1.5 },
  { label: "Reports", icon: BarChart3, x: 83, y: 80, at: 2.1 },
];

const SceneHub = ({ lt }) => (
  <div className="relative h-[160px] overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {hubNodes.map((n) => {
        const k = ease(clamp((lt - n.at) / 0.8));
        return (
          <line
            key={n.label}
            x1={n.x}
            y1={n.y}
            x2="50"
            y2="50"
            stroke="#0CA6B7"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength="1"
            style={{ opacity: k }}
          />
        );
      })}
    </svg>

    {hubNodes.map((n) => {
      if (lt < n.at + 1) return null;
      const p = ((lt - n.at - 1) * 0.45) % 1;
      const [x, y] = pointOnPath([[n.x, n.y], [50, 50]], p);
      return (
        <span
          key={`d${n.label}`}
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0CA6B7]"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            boxShadow: "0 0 8px 2px rgba(12,166,183,.45)",
          }}
        />
      );
    })}

    <div
      className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl bg-[#0CA6B7] text-white shadow-lg shadow-[#0CA6B7]/30 transition-transform duration-500 ${
        lt > 0.1 ? "scale-100" : "scale-75"
      }`}
    >
      <span className="text-sm font-extrabold leading-none">T</span>
      <span className="mt-0.5 text-[7px] font-bold tracking-wide">TRAKKO</span>
    </div>

    {hubNodes.map((n) => {
      const Icon = n.icon;
      return (
        <div
          key={n.label}
          className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 text-[10px] font-semibold text-[#111827] shadow-sm ring-1 ring-[#BCE9EC] transition-all duration-500 ${
            lt > n.at ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <Icon size={12} className="text-[#0CA6B7]" />
          {n.label}
        </div>
      );
    })}
  </div>
);

/* ---------- Scene 3: Organized Workflows ---------- */

const flowSteps = [
  { label: "Request raised", at: 0.5 },
  { label: "Manager review", at: 1.5 },
  { label: "HR approval", at: 2.5 },
  { label: "Logged", at: 3.4 },
];

const auditLines = [
  { t: "09:02", d: "Leave requested", at: 0.8 },
  { t: "09:10", d: "Manager approved", at: 1.8 },
  { t: "09:15", d: "HR approved", at: 2.8 },
];

const SceneFlow = ({ lt }) => {
  const done = lt >= 3.6;
  return (
    <div className="flex h-[160px] gap-3">
      <ul className="flex-1 rounded-xl border border-slate-100 bg-white p-2.5 shadow-sm">
        {flowSteps.map((st, i) => {
          const ok = lt >= st.at;
          const last = i === flowSteps.length - 1;
          return (
            <li key={st.label} className="relative flex items-center gap-2 pb-3 last:pb-0">
              {!last && (
                <span className="absolute left-[9px] top-5 h-[calc(100%-12px)] w-px bg-slate-100">
                  <span
                    className="block w-full bg-[#0CA6B7] transition-all duration-500"
                    style={{ height: lt >= flowSteps[i + 1].at ? "100%" : "0%" }}
                  />
                </span>
              )}
              <span
                className={`z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                  ok
                    ? "bg-[#0CA6B7] text-white"
                    : "border border-[#CBD5E1] bg-white"
                }`}
              >
                {ok && <Check size={10} strokeWidth={3} />}
              </span>
              <span
                className={`text-[11px] ${
                  ok ? "font-semibold text-[#111827]" : "text-[#8493A7]"
                }`}
              >
                {st.label}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex w-[125px] shrink-0 flex-col rounded-xl border border-slate-100 bg-white p-2.5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold text-[#111827]">Audit log</p>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold transition-colors ${
              done
                ? "bg-green-50 text-green-600"
                : "bg-[#E6F7F9] text-[#0CA6B7]"
            }`}
          >
            {done ? "Approved" : "Pending"}
          </span>
        </div>
        <ul className="mt-1.5 space-y-1">
          {auditLines.map((l) => (
            <li
              key={l.t}
              className={`rounded bg-slate-50 px-1 py-0.5 ${show(lt > l.at)}`}
            >
              <span className="block font-mono text-[8px] text-[#8493A7]">
                {l.t}
              </span>
              <span className="block text-[9px] font-medium text-[#111827]">
                {l.d}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const sceneBodies = [ScenePeople, SceneHub, SceneFlow];

/* ---------- Animated approach card ---------- */

const ApproachVisual = () => {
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
  const active = pillars[s];
  const ActiveIcon = active.icon;
  const Body = sceneBodies[s];

  const jumpTo = (i) => setT(i * SCENE + (reduced ? SCENE - 0.3 : 0.01));

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full"
    >
      <style>{`
        @keyframes tk-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .tk-fade{animation:tk-fade .4s ease-out}
        @media (prefers-reduced-motion: reduce){.tk-fade{animation:none}}
      `}</style>

      <div
        className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full bg-[#0CA6B7]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white p-4 shadow-2xl shadow-slate-200/70 sm:p-5">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7]">
              Our Approach
            </p>
            <h2 className="mt-0.5 text-base font-bold text-[#111827] sm:text-lg">
              People First. Progress Always.
            </h2>
          </div>

          <span className="rounded-lg border border-[#CBEFF2] bg-[#F0FBFC] px-2.5 py-1 text-right">
            <span className="block text-[9px] font-medium text-[#536B89]">
              Built Around
            </span>
            <span className="block text-[10px] font-bold text-[#0CA6B7]">
              Workforce Needs
            </span>
          </span>
        </div>

        {/* Pillar tabs with video-style progress */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isActive = index === s;
            const fill = index < s ? 100 : isActive ? (lt / SCENE) * 100 : 0;

            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => jumpTo(index)}
                aria-pressed={isActive}
                className={`group relative flex flex-col items-start overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-[#0CA6B7] bg-[#F0FBFC]"
                    : "border-[#E5EAF0] bg-[#F8FAFC] hover:border-[#BCE9EC] hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-[#0CA6B7] text-white"
                        : `${pillar.accentBg} ${pillar.accentText}`
                    }`}
                  >
                    <Icon size={13} />
                  </span>
                  <span className="font-mono text-[9px] font-bold text-[#94A3B8]">
                    {pillar.number}
                  </span>
                </div>

                <span className="mt-2 text-[11px] font-bold leading-4 text-[#111827]">
                  {pillar.title}
                </span>

                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E5EAF0]">
                  <span
                    className="block h-full bg-[#0CA6B7]"
                    style={{ width: `${fill}%` }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated spotlight stage */}
        <div className="mt-3 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-3 sm:p-4">
          <div key={`h${s}`} className="tk-fade flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${active.accentBg} ${active.accentText}`}
              >
                <ActiveIcon size={20} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#111827]">
                  {active.title}
                </h3>
                <p className="text-[11px] text-[#536B89]">
                  {active.subtitle}
                </p>
              </div>
            </div>

            <span className="hidden rounded-md border border-[#E5EAF0] bg-white px-2 py-0.5 text-right sm:block">
              <span className="block text-[9px] text-[#8493A7]">
                {active.metricLabel}
              </span>
              <span className="block text-[10px] font-bold text-[#0CA6B7]">
                {active.metricValue}
              </span>
            </span>
          </div>

          {/* Scene body (the "video") */}
          <div key={`b${s}`} className="tk-fade mt-3">
            <Body lt={lt} />
          </div>

          {/* Capability chips appear one by one */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {active.tags.map((tag, i) => (
              <span
                key={tag}
                className={`inline-flex items-center gap-1 rounded border border-[#E5EAF0] bg-white px-2 py-0.5 text-[10px] font-medium text-[#536B89] ${show(
                  lt > 0.6 + i * 0.7
                )}`}
              >
                <CheckCircle2 size={10} className="text-[#0CA6B7]" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Signature Banner */}
        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#0CA6B7] to-[#098C9B] px-4 py-3">
          <div>
            <p className="text-[11px] font-medium text-white/85">
              The TRAKKO Approach
            </p>
            <p
              className="text-sm font-bold text-white sm:text-base"
              style={{ color: "#FFFFFF" }}
            >
              One Platform for Your Workforce Operations.
            </p>
          </div>

          <a
            href="/book-a-demo"
            aria-label="Discover TRAKKO"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-white hover:text-[#0CA6B7]"
          >
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
};

/* ---------- About Hero ---------- */

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
      {/* Subtle Ambient Background */}
      <div
        className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-[#0CA6B7]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-32 h-96 w-96 rounded-full bg-[#1688B5]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 [&>*]:min-w-0">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
              About TRAKKO
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
              Simplifying the Way
              <span className="relative block w-fit text-[#0CA6B7]">
                Businesses Manage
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
              Their Workforce
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#536B89] sm:text-base sm:leading-7">
              TRAKKO is designed to bring workforce management and everyday HR
              operations together in one platform. From employee management and
              attendance to payroll, field tracking and reports, we help
              businesses organize their workforce activities more efficiently.
            </p>

            {/* Highlights */}
            <div className="mt-6 space-y-2.5">
              {[
                "Simplified employee management",
                "Organized HR and workforce operations",
                "Better visibility into daily activities",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-[#0CA6B7]"
                  />
                  <span className="text-sm font-medium text-[#536B89]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="/book-a-demo"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
              >
                Discover TRAKKO
                <ArrowRight size={17} />
              </a>

              <a
                href="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5ED] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition hover:border-[#0CA6B7] hover:bg-[#F0FBFC] hover:text-[#0CA6B7]"
              >
                Explore Features
              </a>
            </div>
          </div>

          {/* Right: Animated Approach card */}
          <ApproachVisual />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;