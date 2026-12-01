import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Layers3,
  Zap,
  Users,
  MapPin,
  BarChart3,
  ShieldCheck,
  Headphones,
  Settings,
  ArrowRight,
  Check,
  Pause,
  Play,
} from "lucide-react";

/* ---------- Timeline ---------- */

const SCENE = 6; // seconds per chapter
const TOTAL = SCENE * 4;
const TICK = 0.1;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fmt = (s) => `0:${String(Math.floor(s)).padStart(2, "0")}`;
const show = (on) =>
  `transition-all duration-500 ${
    on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
  }`;
const ptrPhase = (lt, clickAt) =>
  lt < clickAt - 1.5 ? 0 : lt < clickAt - 0.8 ? 1 : 2;

/* ---------- Mini Helpers ---------- */

const Pointer = ({ phase, pressed }) => (
  <span
    className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-5 w-5 transition-all duration-[800ms] ease-out"
    style={{
      transform: phase === 2 ? "translate(5px, 5px)" : "translate(75px, 55px)",
      opacity: phase === 0 ? 0 : 1,
    }}
  >
    {pressed && (
      <span className="tk-why-click absolute -left-1.5 -top-1.5 h-4 w-4 rounded-full border-2 border-[#0CA6B7]" />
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
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

/* ---------- 4 Video Scenes ---------- */

const SceneCentralized = ({ lt }) => {
  const click = 1.6;
  const synced = lt >= click + 0.25;

  const modules = [
    { name: "Employee Records", sub: "Profiles & roles", at: 0.3 },
    { name: "Attendance & Leave", sub: "Daily check-ins", at: 0.7 },
    { name: "Payroll Processing", sub: "Salary & slips", at: 2.0 },
    { name: "Expense & Claims", sub: "Quick approvals", at: 2.4 },
  ];

  return (
    <div className="mx-auto w-full max-w-[500px] space-y-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            Centralized Workforce Hub
          </p>
          <p className="text-[10px] text-[#8493A7]">
            All HR workflows connected in one system
          </p>
        </div>

        {synced ? (
          <Chip tone="green">Unified</Chip>
        ) : (
          <span className="relative">
            <span
              className={`block rounded-lg bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.2 ? "scale-95" : ""
              }`}
            >
              Connect All
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.2}
            />
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {modules.map((mod) => (
          <div
            key={mod.name}
            className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
              lt >= mod.at
            )}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#111827]">
                {mod.name}
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#EAF9FA] text-[#0CA6B7]">
                <Check size={10} strokeWidth={3} />
              </span>
            </div>
            <p className="mt-1 text-[10px] text-[#8493A7]">{mod.sub}</p>
          </div>
        ))}
      </div>

      <div
        className={`flex items-center gap-2 rounded-lg bg-[#F0FBFC] px-3 py-2 text-[11px] font-medium text-[#0B7A87] ${show(
          lt >= 3.1
        )}`}
      >
        <Check size={13} strokeWidth={3} />
        No switching between separate HR tools
      </div>
    </div>
  );
};

const ScenePeopleRecords = ({ lt }) => {
  const click = 1.9;
  const resolved = lt >= click + 0.25;

  return (
    <div className="mx-auto w-full max-w-[500px] space-y-2.5">
      <div
        className={`flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
          lt >= 0.25
        )}`}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF9FA] text-xs font-bold text-[#0CA6B7]">
            PV
          </span>
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Priya Verma · HR Profile
            </p>
            <p className="text-[10px] text-[#8493A7]">
              Documents, department &amp; role structured
            </p>
          </div>
        </div>
        <Chip tone="teal">Organized</Chip>
      </div>

      <div
        className={`flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
          lt >= 0.85
        )}`}
      >
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Employee Request #104
          </p>
          <p className="text-[10px] text-[#8493A7]">
            Shift update request · Waiting review
          </p>
        </div>

        {resolved ? (
          <Chip tone="green">Resolved</Chip>
        ) : (
          <span className="relative">
            <span
              className={`block rounded-md bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.2 ? "scale-95" : ""
              }`}
            >
              Resolve
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.2}
            />
          </span>
        )}
      </div>

      <div
        className={`grid grid-cols-3 gap-2 rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
          lt >= 2.7
        )}`}
      >
        {["Profile Info", "HR Records", "Requests Log"].map((item) => (
          <div
            key={item}
            className="flex items-center gap-1.5 rounded-lg bg-[#F8FAFC] px-2.5 py-2 text-[10px] font-semibold text-[#111827]"
          >
            <Check size={11} className="shrink-0 text-[#0CA6B7]" strokeWidth={3} />
            <span className="truncate">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SceneFieldFlexible = ({ lt }) => {
  const click = 1.8;
  const verified = lt >= click + 0.25;

  const workflows = [
    { label: "Shifts & Rosters", at: 2.5 },
    { label: "Overtime Logs", at: 2.9 },
    { label: "Timesheets", at: 3.3 },
    { label: "Travel Records", at: 3.7 },
  ];

  return (
    <div className="mx-auto w-full max-w-[500px] space-y-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            Field Visibility &amp; Shifts
          </p>
          <p className="text-[10px] text-[#8493A7]">
            Geo-fenced locations &amp; flexible schedules
          </p>
        </div>

        {verified ? (
          <Chip tone="green">Geo-Verified</Chip>
        ) : (
          <span className="relative">
            <span
              className={`block rounded-lg bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.2 ? "scale-95" : ""
              }`}
            >
              Verify Check-In
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.2}
            />
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {[
          { site: "Indore HQ", team: "Office · 142 active", at: 0.3 },
          { site: "Bhopal Field Zone", team: "Field · 48 checked in", at: 0.7 },
        ].map((loc) => (
          <div
            key={loc.site}
            className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(
              lt >= loc.at
            )}`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
              <MapPin size={13} className="text-[#0CA6B7]" />
              {loc.site}
            </div>
            <p className="mt-1 text-[10px] text-[#8493A7]">{loc.team}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {workflows.map((wf) => (
          <div
            key={wf.label}
            className={`rounded-lg border border-[#CBEFF2] bg-[#F0FBFC] px-2.5 py-2 text-center text-[10px] font-semibold text-[#0B7A87] ${show(
              lt >= wf.at
            )}`}
          >
            {wf.label}
          </div>
        ))}
      </div>
    </div>
  );
};

const SceneInsightsBusiness = ({ lt }) => {
  const click = 1.7;
  const weekly = lt >= click + 0.2;
  const bars = [52, 74, 66, 88, 94, 70];
  const grow = ease(clamp((lt - 0.5) / 1.4));

  return (
    <div className="mx-auto w-full max-w-[500px] space-y-2.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            Operational Reports
          </p>
          <p className="text-[10px] text-[#8493A7]">
            Built for practical HR &amp; business decisions
          </p>
        </div>

        <span className="relative inline-flex rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-0.5">
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ${
              !weekly ? "bg-white text-[#111827] shadow-xs" : "text-[#8493A7]"
            }`}
          >
            Daily
          </span>
          <span
            className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors ${
              weekly ? "bg-[#0CA6B7] text-white" : "text-[#536B89]"
            }`}
          >
            Monthly
          </span>
          <Pointer
            phase={ptrPhase(lt, click)}
            pressed={lt >= click && lt < click + 0.2}
          />
        </span>
      </div>

      <div className="rounded-xl border border-[#E5EAF0] bg-white p-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#111827]">
            Workforce Summary
          </span>
          <Chip tone="teal">{weekly ? "Monthly View" : "Daily View"}</Chip>
        </div>

        <div className="mt-3 flex h-20 items-end gap-2">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t bg-[#0CA6B7]"
              style={{
                height: `${h * grow}%`,
                opacity: 0.45 + i * 0.1,
              }}
            />
          ))}
        </div>
      </div>

      <div
        className={`flex items-center justify-between rounded-lg bg-[#EAF9FA] px-3 py-2 text-[11px] font-medium text-[#0B7A87] ${show(
          lt >= 2.8
        )}`}
      >
        <span className="flex items-center gap-1.5">
          <Check size={13} strokeWidth={3} />
          Practical insights for growing organizations
        </span>
        <span className="font-bold">Ready</span>
      </div>
    </div>
  );
};

/* ---------- 4 Chapters Covering All 8 Original Reasons ---------- */

const chapters = [
  {
    number: "01",
    url: "app.trakko.si/workspace",
    title: "Unified Platform & Simpler HR",
    items: [
      {
        icon: Layers3,
        title: "All-in-One Platform",
        description:
          "Manage employee information, attendance, payroll, leave, expenses and workforce activities from one centralized platform.",
      },
      {
        icon: Zap,
        title: "Simplified HR Operations",
        description:
          "Organize everyday HR tasks and reduce the complexity of managing multiple workforce processes.",
      },
    ],
    Scene: SceneCentralized,
  },
  {
    number: "02",
    url: "app.trakko.si/records",
    title: "People-First & Structured Data",
    items: [
      {
        icon: Users,
        title: "Employee-Centric Management",
        description:
          "Keep employee profiles, requests, complaints and important workforce information organized.",
      },
      {
        icon: ShieldCheck,
        title: "Organized Information",
        description:
          "Keep important employee and HR records structured and accessible through a centralized system.",
      },
    ],
    Scene: ScenePeopleRecords,
  },
  {
    number: "03",
    url: "app.trakko.si/field-ops",
    title: "Field Tracking & Flexible Ops",
    items: [
      {
        icon: MapPin,
        title: "Field Workforce Visibility",
        description:
          "Support location-based attendance, geo-fencing and workforce visibility across different locations.",
      },
      {
        icon: Settings,
        title: "Flexible Workforce Processes",
        description:
          "Organize shifts, overtime, timesheets, travel and other employee-related workflows.",
      },
    ],
    Scene: SceneFieldFlexible,
  },
  {
    number: "04",
    url: "app.trakko.si/insights",
    title: "Actionable Insights & Focus",
    items: [
      {
        icon: BarChart3,
        title: "Reports & Insights",
        description:
          "Access daily, weekly and monthly workforce reports to review operational information.",
      },
      {
        icon: Headphones,
        title: "Business-Focused Approach",
        description:
          "Explore workforce management capabilities designed around practical business and HR requirements.",
      },
    ],
    Scene: SceneInsightsBusiness,
  },
];

/* ---------- Section ---------- */

const WhyChooseUs = () => {
  const rootRef = useRef(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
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

  const index = Math.min(chapters.length - 1, Math.floor(t / SCENE));
  const lt = t - index * SCENE;
  const activeChapter = chapters[index];
  const ActiveScene = activeChapter.Scene;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = clamp((e.clientX - rect.left) / rect.width);
    setT(ratio * TOTAL);
  };

  return (
    <section className="bg-[#F7FAFC] py-14 lg:py-20">
      <style>{`
        @keyframes tk-why-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes tk-why-click{from{transform:scale(.6);opacity:.9}to{transform:scale(2.3);opacity:0}}
        .tk-why-fade{animation:tk-why-fade .4s ease-out}
        .tk-why-click{animation:tk-why-click .45s ease-out both}
        @media (prefers-reduced-motion: reduce){.tk-why-fade,.tk-why-click{animation:none}}
      `}</style>

      <div ref={rootRef} className="container-custom">
        {/* Compact Split Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1 text-xs font-semibold text-[#0CA6B7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Why Choose TRAKKO
            </span>

            <h2 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              A Smarter Way to{" "}
              <span className="text-[#0CA6B7]">Manage Your Workforce</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#536B89]">
            Watch how TRAKKO brings 8 core workforce advantages together in one
            practical platform.
          </p>
        </div>

        {/* Left: 4 Chapter Cards (8 Advantages) + Right: Interactive Video Player */}
        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:gap-8">
          {/* Chapter Selector List */}
          <ol className="order-2 space-y-2.5 lg:order-1">
            {chapters.map((chapter, i) => {
              const active = i === index;
              const complete = i < index;

              return (
                <li key={chapter.number}>
                  <button
                    type="button"
                    onClick={() => setT(i * SCENE)}
                    aria-current={active ? "step" : undefined}
                    className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#BCE9EC] bg-white shadow-sm"
                        : "border-transparent bg-white/50 hover:border-[#E5EAF0] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold transition-colors ${
                            active
                              ? "bg-[#0CA6B7] text-white"
                              : complete
                              ? "bg-[#0CA6B7]/15 text-[#0CA6B7]"
                              : "bg-[#EAF9FA] text-[#0CA6B7]"
                          }`}
                        >
                          {complete ? <Check size={12} strokeWidth={3} /> : chapter.number}
                        </span>
                        <span className="text-xs font-bold text-[#111827]">
                          {chapter.title}
                        </span>
                      </div>

                      <span className="text-[10px] font-semibold text-[#0CA6B7]">
                        2 Advantages
                      </span>
                    </div>

                    {/* Paired Advantages inside Chapter */}
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {chapter.items.map((adv) => {
                        const AdvIcon = adv.icon;
                        return (
                          <div
                            key={adv.title}
                            title={adv.description}
                            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${
                              active
                                ? "border-[#E5F4F6] bg-[#F7FCFD]"
                                : "border-[#E5EAF0] bg-white"
                            }`}
                          >
                            <AdvIcon
                              size={13}
                              className="shrink-0 text-[#0CA6B7]"
                            />
                            <span className="truncate text-[11px] font-semibold text-[#334155]">
                              {adv.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {active && (
                      <span className="mt-2.5 block h-1 overflow-hidden rounded-full bg-[#E5EAF0]">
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

          {/* Right: Video Player */}
          <div className="order-1 lg:order-2">
            <div className="w-full overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-xl shadow-slate-200/70">
              {/* Browser Bar */}
              <div className="flex items-center gap-3 border-b border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2">
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-[#536B89] ring-1 ring-[#E5EAF0]">
                  {activeChapter.url}
                </span>
                <span className="hidden text-[10px] font-semibold text-[#8493A7] sm:block">
                  Demo data
                </span>
              </div>

              {/* Active Advantage Description Banner */}
              <div className="border-b border-[#E5EAF0] bg-[#F0FBFC]/70 px-4 py-2.5 sm:px-5">
                <p className="text-[11px] font-bold text-[#0CA6B7]">
                  Advantage {activeChapter.number} · {activeChapter.title}
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#536B89]">
                  {activeChapter.items[0].description}
                </p>
              </div>

              {/* Video Stage */}
              <div className="h-[300px] overflow-hidden bg-[#FBFDFE] p-4 sm:p-5">
                <div key={index} className="tk-why-fade">
                  <ActiveScene lt={lt} />
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3 border-t border-[#E5EAF0] bg-white px-3.5 py-2.5">
                <button
                  type="button"
                  onClick={() => setPlaying((v) => !v)}
                  aria-label={playing ? "Pause preview" : "Play preview"}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-white transition hover:bg-[#098C9B]"
                >
                  {playing ? (
                    <Pause size={14} fill="currentColor" />
                  ) : (
                    <Play size={14} fill="currentColor" className="ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSeek}
                  aria-label="Seek timeline"
                  className="flex h-4 flex-1 cursor-pointer items-center"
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
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#BCE9EC] bg-white px-6 py-5 shadow-xs sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#111827] sm:text-xl">
              Bring Your Workforce Operations Together
            </h3>
            <p className="mt-1 text-xs leading-5 text-[#536B89] sm:text-sm">
              Explore the tools and capabilities available with TRAKKO.
            </p>
          </div>

          <a
            href="/book-a-demo"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
          >
            Book a Demo
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;