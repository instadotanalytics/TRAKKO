import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

/* ---------- Timeline ---------- */

const SCENE = 5; // seconds per pillar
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
  lt < clickAt - 1.4 ? 0 : lt < clickAt - 0.8 ? 1 : 2;

/* ---------- Mini Helpers ---------- */

const Pointer = ({ phase, pressed }) => (
  <span
    className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-4 w-4 transition-all duration-[800ms] ease-out"
    style={{
      transform: phase === 2 ? "translate(4px, 4px)" : "translate(68px, 48px)",
      opacity: phase === 0 ? 0 : 1,
    }}
  >
    {pressed && (
      <span className="tk-cta-click absolute -left-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#0CA6B7]" />
    )}
    <svg viewBox="0 0 20 20" className="h-4 w-4 drop-shadow">
      <path
        d="M3 2l12 7-5 1.5L7.5 16z"
        fill="#111827"
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

/* ---------- 4 Video Scenes ---------- */

const SceneEmployees = ({ lt }) => {
  const click = 1.6;
  const added = lt >= click + 0.2;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#111827]">
          Employee Directory
        </span>
        <span className="relative">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[10px] font-semibold transition-all ${
              added
                ? "bg-green-50 text-green-600"
                : "bg-[#0CA6B7] text-white"
            } ${lt >= click && lt < click + 0.15 ? "scale-95" : ""}`}
          >
            {added ? (
              <>
                <Check size={10} strokeWidth={3} /> Synced
              </>
            ) : (
              "+ Add Employee"
            )}
          </span>
          <Pointer
            phase={ptrPhase(lt, click)}
            pressed={lt >= click && lt < click + 0.15}
          />
        </span>
      </div>

      {[
        { name: "Priya Verma", role: "HR Manager · Indore HQ", at: 0.3 },
        { name: "Rahul Sharma", role: "Sales Lead · Bhopal Site", at: 2.0 },
      ].map((emp) => (
        <div
          key={emp.name}
          className={`flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white px-3 py-2 ${show(
            lt >= emp.at
          )}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF9FA] text-[11px] font-bold text-[#0CA6B7]">
              {emp.name[0]}
            </span>
            <div>
              <p className="text-xs font-semibold text-[#111827]">{emp.name}</p>
              <p className="text-[10px] text-[#8493A7]">{emp.role}</p>
            </div>
          </div>
          <span className="rounded-full bg-[#E6F8FA] px-2 py-0.5 text-[10px] font-semibold text-[#0CA6B7]">
            Active
          </span>
        </div>
      ))}
    </div>
  );
};

const SceneAttendance = ({ lt }) => {
  const click = 2.0;
  const approved = lt >= click + 0.2;

  return (
    <div className="space-y-2">
      <div
        className={`flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white px-3 py-2.5 ${show(
          lt >= 0.2
        )}`}
      >
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Morning Shift · 09:00 AM
          </p>
          <p className="text-[10px] text-[#8493A7]">
            Geo-fenced check-in active
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF9FA] px-2.5 py-0.5 text-[10px] font-semibold text-[#0CA6B7]">
          <MapPin size={10} /> Live
        </span>
      </div>

      <div
        className={`flex items-center justify-between rounded-xl border border-[#E5EAF0] bg-white px-3 py-2.5 ${show(
          lt >= 0.8
        )}`}
      >
        <div>
          <p className="text-xs font-semibold text-[#111827]">
            Amit Patel · Leave Request
          </p>
          <p className="text-[10px] text-[#8493A7]">1 day · Casual leave</p>
        </div>

        {approved ? (
          <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-[10px] font-semibold text-green-600">
            Approved
          </span>
        ) : (
          <span className="relative">
            <span
              className={`block rounded-md bg-[#0CA6B7] px-2.5 py-1 text-[10px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.15 ? "scale-95" : ""
              }`}
            >
              Approve
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.15}
            />
          </span>
        )}
      </div>
    </div>
  );
};

const ScenePayroll = ({ lt }) => {
  const click = 1.6;
  const progress = ease(clamp((lt - (click + 0.15)) / 1.8));
  const done = progress >= 1;

  return (
    <div className="space-y-2.5">
      <div className="rounded-xl border border-[#E5EAF0] bg-white p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Monthly Payroll Run
            </p>
            <p className="text-[10px] text-[#8493A7]">
              Attendance &amp; salary records synced
            </p>
          </div>

          {lt < click + 0.15 ? (
            <span className="relative">
              <span
                className={`block rounded-md bg-[#0CA6B7] px-2.5 py-1 text-[10px] font-semibold text-white transition-transform ${
                  lt >= click ? "scale-95" : ""
                }`}
              >
                Run Payroll
              </span>
              <Pointer
                phase={ptrPhase(lt, click)}
                pressed={lt >= click && lt < click + 0.15}
              />
            </span>
          ) : (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                done
                  ? "bg-green-50 text-green-600"
                  : "bg-[#E6F8FA] text-[#0CA6B7]"
              }`}
            >
              {done ? "Completed" : "Processing"}
            </span>
          )}
        </div>

        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#E5EAF0]">
          <div
            className="h-full rounded-full bg-[#0CA6B7]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <div
        className={`flex items-center justify-between rounded-xl bg-[#F0FBFC] px-3 py-2 text-[11px] font-medium text-[#0B7A87] ${show(
          done
        )}`}
      >
        <span className="flex items-center gap-1.5">
          <Check size={13} strokeWidth={3} /> Payslips &amp; PF/ESIC records
          ready
        </span>
        <span className="font-bold">248/248</span>
      </div>
    </div>
  );
};

const SceneReports = ({ lt }) => {
  const click = 2.6;
  const exported = lt >= click + 0.2;
  const bars = [48, 72, 60, 86, 94, 68];
  const grow = ease(clamp((lt - 0.3) / 1.3));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#111827]">
          Workforce Summary
        </span>
        {exported ? (
          <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-[10px] font-semibold text-green-600">
            Report Ready
          </span>
        ) : (
          <span className="relative">
            <span
              className={`block rounded-md bg-[#0CA6B7] px-2.5 py-1 text-[10px] font-semibold text-white transition-transform ${
                lt >= click && lt < click + 0.15 ? "scale-95" : ""
              }`}
            >
              Export PDF
            </span>
            <Pointer
              phase={ptrPhase(lt, click)}
              pressed={lt >= click && lt < click + 0.15}
            />
          </span>
        )}
      </div>

      <div className="rounded-xl border border-[#E5EAF0] bg-white p-3">
        <div className="flex items-center justify-between text-[10px] text-[#8493A7]">
          <span>Weekly Productivity &amp; Attendance</span>
          <span className="font-semibold text-[#0CA6B7]">87% Avg</span>
        </div>

        <div className="mt-2.5 flex h-16 items-end gap-2">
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
    </div>
  );
};

const demoModules = [
  {
    number: "01",
    label: "Employees",
    title: "Employee Management",
    url: "app.trakko.si/employees",
    icon: Users,
    Scene: SceneEmployees,
  },
  {
    number: "02",
    label: "Attendance",
    title: "Attendance & Shifts",
    url: "app.trakko.si/attendance",
    icon: Clock,
    Scene: SceneAttendance,
  },
  {
    number: "03",
    label: "Payroll",
    title: "Payroll Management",
    url: "app.trakko.si/payroll",
    icon: Wallet,
    Scene: ScenePayroll,
  },
  {
    number: "04",
    label: "Reports",
    title: "Reports & Analytics",
    url: "app.trakko.si/reports",
    icon: BarChart3,
    Scene: SceneReports,
  },
];

/* ---------- Main CTA Section ---------- */

const CTASection = () => {
  const rootRef = useRef(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  const benefits = [
    "Simplify everyday HR operations",
    "Manage attendance and payroll",
    "Organize your entire workforce",
  ];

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

  const index = Math.min(demoModules.length - 1, Math.floor(t / SCENE));
  const lt = t - index * SCENE;
  const activeModule = demoModules[index];
  const ActiveScene = activeModule.Scene;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = clamp((e.clientX - rect.left) / rect.width);
    setT(ratio * TOTAL);
  };

  return (
    <section className="bg-white py-14 lg:py-20">
      <style>{`
        @keyframes tk-cta-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes tk-cta-click{from{transform:scale(.6);opacity:.9}to{transform:scale(2.3);opacity:0}}
        .tk-cta-fade{animation:tk-cta-fade .4s ease-out}
        .tk-cta-click{animation:tk-cta-click .45s ease-out both}
        @media (prefers-reduced-motion: reduce){.tk-cta-fade,.tk-cta-click{animation:none}}
      `}</style>

      <div ref={rootRef} className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0CA6B7] via-[#0B9AA9] to-[#08818E] px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
          {/* Background Decorations */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white sm:text-sm">
                <Sparkles size={15} />
                Get Started With TRAKKO
              </div>

              <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Ready to Make Workforce Management Simpler?
              </h2>

              <p className="mt-3.5 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
                Bring employee management, attendance, payroll, field tracking
                and workforce reporting together — watch how TRAKKO works in
                seconds.
              </p>

              {/* Benefits */}
              <div className="mt-5 space-y-2.5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2.5">
                    <CheckCircle2 size={17} className="shrink-0 text-white" />
                    <span className="text-sm font-medium text-white">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0CA6B7] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F0FBFC]"
                >
                  <CalendarCheck size={17} />
                  Book a Free Demo
                  <ArrowRight size={16} />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <MessageCircle size={17} />
                  Contact Us
                </a>
              </div>
            </div>

            {/* Right: Interactive Video Preview Card */}
            <div className="mx-auto w-full max-w-lg">
              <div className="overflow-hidden rounded-2xl border border-white/25 bg-white shadow-2xl shadow-black/15">
                {/* Browser Top Bar */}
                <div className="flex items-center gap-3 border-b border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <i className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                    <i className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                  </span>
                  <span className="min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-center text-[11px] text-[#536B89] ring-1 ring-[#E5EAF0]">
                    {activeModule.url}
                  </span>
                  <span className="text-[10px] font-semibold text-[#0CA6B7]">
                    Live Demo
                  </span>
                </div>

                {/* Clickable 4-Module Switcher Pills */}
                <div className="grid grid-cols-4 gap-1.5 border-b border-[#E5EAF0] bg-[#F7FAFC] p-2">
                  {demoModules.map((mod, i) => {
                    const Icon = mod.icon;
                    const isActive = i === index;

                    return (
                      <button
                        key={mod.number}
                        type="button"
                        onClick={() => setT(i * SCENE)}
                        className={`relative overflow-hidden rounded-lg px-2 py-1.5 text-left transition ${
                          isActive
                            ? "bg-white text-[#111827] shadow-xs ring-1 ring-[#BCE9EC]"
                            : "text-[#536B89] hover:bg-white/60"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Icon
                            size={12}
                            className={
                              isActive ? "text-[#0CA6B7]" : "text-[#8493A7]"
                            }
                          />
                          <span className="truncate text-[10px] font-semibold sm:text-[11px]">
                            {mod.label}
                          </span>
                        </div>
                        {isActive && (
                          <span className="mt-1 block h-0.5 overflow-hidden rounded-full bg-[#E5EAF0]">
                            <span
                              className="block h-full bg-[#0CA6B7]"
                              style={{ width: `${(lt / SCENE) * 100}%` }}
                            />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Animated Video Stage */}
                <div className="h-[195px] overflow-hidden bg-[#FBFDFE] p-3.5 sm:p-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                    {activeModule.number} &middot; {activeModule.title}
                  </p>
                  <div key={index} className="tk-cta-fade">
                    <ActiveScene lt={lt} />
                  </div>
                </div>

                {/* Player Scrubber Controls */}
                <div className="flex items-center gap-3 border-t border-[#E5EAF0] bg-white px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => setPlaying((v) => !v)}
                    aria-label={playing ? "Pause preview" : "Play preview"}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-white transition hover:bg-[#098C9B]"
                  >
                    {playing ? (
                      <Pause size={12} fill="currentColor" />
                    ) : (
                      <Play size={12} fill="currentColor" className="ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSeek}
                    aria-label="Seek demo timeline"
                    className="flex h-4 flex-1 cursor-pointer items-center"
                  >
                    <span className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5EAF0]">
                      <span
                        className="block h-full rounded-full bg-[#0CA6B7]"
                        style={{ width: `${(t / TOTAL) * 100}%` }}
                      />
                    </span>
                  </button>

                  <span className="shrink-0 text-[10px] font-medium tabular-nums text-[#8493A7]">
                    {fmt(t)} / {fmt(TOTAL)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;