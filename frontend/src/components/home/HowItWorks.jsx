import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  FileText,
  MapPin,
  Pause,
  Play,
  Receipt,
  CalendarDays,
  UserCheck,
} from "lucide-react";

/* ---------- Timeline ---------- */

const SCENE = 7; // seconds per step
const TOTAL = SCENE * 4;
const TICK = 0.1;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fmt = (s) => `0:${String(Math.floor(s)).padStart(2, "0")}`;
const show = (on) =>
  `transition-all duration-500 ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`;
const typed = (text, lt, start, cps = 12) =>
  text.slice(0, clamp(Math.floor((lt - start) * cps), 0, text.length));
// cursor: 0 hidden, 1 approaching, 2 on target
const ptrPhase = (lt, clickAt) => (lt < clickAt - 1.6 ? 0 : lt < clickAt - 0.9 ? 1 : 2);

/* ---------- Small pieces ---------- */

const Pointer = ({ phase, pressed }) => (
  <span
    className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-5 w-5 transition-all duration-[900ms] ease-out"
    style={{
      transform: phase === 2 ? "translate(6px, 6px)" : "translate(90px, 70px)",
      opacity: phase === 0 ? 0 : 1,
    }}
  >
    {pressed && <span className="tk-click absolute -left-1.5 -top-1.5 h-4 w-4 rounded-full border-2 border-[#0CA6B7]" />}
    <svg viewBox="0 0 20 20" className="h-5 w-5 drop-shadow">
      <path d="M3 2l12 7-5 1.5L7.5 16z" fill="#111827" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  </span>
);

const Chip = ({ tone = "teal", children }) => {
  const tones = {
    teal: "bg-[#E6F7F9] text-[#0B7A87]",
    green: "bg-green-50 text-green-600",
    amber: "bg-orange-50 text-orange-500",
    gray: "bg-[#F1F5F9] text-[#536B89]",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
};

const Avatar = ({ name }) => (
  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F7F8] text-xs font-bold text-[#0CA6B7]">
    {name[0]}
  </span>
);

/* ---------- Scenes ---------- */

const SceneSignup = ({ lt }) => {
  const click = 5.0;
  const loading = lt >= click && lt < click + 1;
  const done = lt >= click + 1;
  const started = lt >= 0.4;
  const focus = lt < 2.1 ? 0 : lt < 3.5 ? 1 : 2;

  if (done) {
    return (
      <div className="tk-fade mx-auto w-full max-w-[300px] rounded-xl border border-[#BCE9EC] bg-white p-5 text-center shadow-sm">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-green-500 text-white">
          <Check size={22} strokeWidth={3} />
        </span>
        <p className="mt-3 text-sm font-semibold text-[#111827]">Your workspace is ready</p>
        <p className="mt-1 text-xs text-[#536B89]">Sunrise Logistics · hr@sunrise.in</p>
        <p className="mt-3 rounded-lg bg-[#F0FBFC] px-3 py-2 text-[11px] text-[#0B7A87]">Next: add your employees</p>
      </div>
    );
  }

  const fields = [
    ["Company name", typed("Sunrise Logistics", lt, 0.5)],
    ["Work email", typed("hr@sunrise.in", lt, 2.2)],
    ["Password", "••••••••".slice(0, clamp(Math.floor((lt - 3.6) * 8), 0, 8))],
  ];

  return (
    <div className="mx-auto w-full max-w-[300px] rounded-xl border border-[#E5EAF0] bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-[#111827]">Create your account</p>
      <div className="mt-3 space-y-2.5">
        {fields.map(([label, value], i) => {
          const on = started && focus === i && lt < click;
          return (
            <div key={label}>
              <p className="text-[10px] font-medium text-[#8493A7]">{label}</p>
              <div className={`mt-0.5 flex h-9 items-center rounded-lg border px-3 text-xs text-[#111827] transition-colors ${on ? "border-[#0CA6B7] ring-2 ring-[#0CA6B7]/15" : "border-[#E5EAF0]"}`}>
                {value}
                {on && <span className="tk-blink ml-px h-3.5 w-px bg-[#0CA6B7]" />}
              </div>
            </div>
          );
        })}
      </div>
      <span className="relative mt-3.5 block">
        <span className={`flex h-9 items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] text-xs font-semibold text-white transition-transform ${lt >= click && lt < click + 0.3 ? "scale-95" : ""}`}>
          {loading ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Creating...
            </>
          ) : (
            "Create account"
          )}
        </span>
        <Pointer phase={ptrPhase(lt, click)} pressed={lt >= click && lt < click + 0.3} />
      </span>
    </div>
  );
};

const people = [
  { name: "Rahul Sharma", role: "Sales Executive", place: "Indore HQ", at: 1.8 },
  { name: "Priya Verma", role: "HR Manager", place: "Indore HQ", at: 2.6 },
  { name: "Amit Patel", role: "Field Technician", place: "Bhopal site", at: 3.4 },
  { name: "Neha Singh", role: "Accountant", place: "Pune office", at: 4.2 },
];

const SceneWorkforce = ({ lt }) => {
  const click = 1.2;
  const count = people.filter((p) => lt >= p.at).length;
  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-[#111827]">Employees</p>
          <Chip tone="gray">{count} added</Chip>
        </div>
        <span className="relative">
          <span className={`block rounded-lg bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${lt >= click && lt < click + 0.3 ? "scale-95" : ""}`}>
            + Add employee
          </span>
          <Pointer phase={ptrPhase(lt, click)} pressed={lt >= click && lt < click + 0.3} />
        </span>
      </div>

      <ul className="mt-3 space-y-1.5">
        {people.map((p) => (
          <li key={p.name} className={`flex items-center gap-3 rounded-lg border border-[#E5EAF0] bg-white px-3 py-2 ${show(lt >= p.at)}`}>
            <Avatar name={p.name} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-[#111827]">{p.name}</span>
              <span className="block truncate text-[10px] text-[#8493A7]">{p.role}</span>
            </span>
            <span className="flex items-center gap-1 text-[10px] text-[#536B89]">
              <MapPin size={11} className="text-[#0CA6B7]" />
              {p.place}
            </span>
          </li>
        ))}
      </ul>

      <div className={`mt-3 flex items-center gap-2 rounded-lg bg-[#F0FBFC] px-3 py-2 text-[11px] font-medium text-[#0B7A87] ${show(lt >= 5.2)}`}>
        <Check size={13} strokeWidth={3} />
        Roles and work locations assigned
      </div>
    </div>
  );
};

const OpsRow = ({ icon: Icon, title, sub, on, children }) => (
  <div className={`flex items-center gap-3 rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(on)}`}>
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F9] text-[#0CA6B7]">
      <Icon size={17} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-xs font-semibold text-[#111827]">{title}</span>
      <span className="block truncate text-[10px] text-[#8493A7]">{sub}</span>
    </span>
    {children}
  </div>
);

const ApproveButton = ({ lt, click }) => {
  const done = lt >= click + 0.1;
  return done ? (
    <Chip tone="green">Approved</Chip>
  ) : (
    <span className="relative">
      <span className="block rounded-md bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white">Approve</span>
      <Pointer phase={ptrPhase(lt, click)} pressed={lt >= click && lt < click + 0.1} />
    </span>
  );
};

const SceneOps = ({ lt }) => {
  const n = lt >= 2.0 ? 3 : lt >= 1.4 ? 2 : lt >= 0.8 ? 1 : 0;
  return (
    <div className="mx-auto w-full max-w-[520px] space-y-2">
      <OpsRow icon={UserCheck} title="Attendance" sub={`${n} of 4 checked in`} on={lt >= 0.3}>
        <span className="w-20">
          <span className="block h-1.5 overflow-hidden rounded-full bg-[#E5EAF0]">
            <span className="block h-full rounded-full bg-[#0CA6B7] transition-all duration-500" style={{ width: `${(n / 4) * 100}%` }} />
          </span>
        </span>
        <Chip tone="teal">Live</Chip>
      </OpsRow>

      <OpsRow icon={CalendarDays} title="Priya Verma · Casual leave" sub="2 days · Waiting for approval" on={lt >= 2.4}>
        <ApproveButton lt={lt} click={4.2} />
      </OpsRow>

      <OpsRow icon={Receipt} title="Amit Patel · Travel expense" sub="₹1,250 · Client visit" on={lt >= 3.4}>
        <ApproveButton lt={lt} click={6.0} />
      </OpsRow>
    </div>
  );
};

const payrollSteps = [
  ["Attendance synced", 0.3],
  ["Deductions calculated", 0.65],
  ["Payslips generated", 0.98],
];

const ScenePayroll = ({ lt }) => {
  const click = 0.9;
  const p = ease(clamp((lt - 1.0) / 2.2));
  const done = p >= 1;
  const bars = [40, 55, 48, 70, 86];
  const g = ease(clamp((lt - 3.8) / 1.2));

  return (
    <div className="mx-auto w-full max-w-[520px] space-y-2.5">
      <div className="rounded-xl border border-[#E5EAF0] bg-white p-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[#111827]">November payroll</p>
          {lt < 1.0 ? (
            <span className="relative">
              <span className={`block rounded-md bg-[#0CA6B7] px-3 py-1.5 text-[11px] font-semibold text-white transition-transform ${lt >= click && lt < click + 0.1 ? "scale-95" : ""}`}>
                Run payroll
              </span>
              <Pointer phase={ptrPhase(lt, click)} pressed={lt >= click && lt < click + 0.1} />
            </span>
          ) : (
            <Chip tone={done ? "green" : "teal"}>{done ? "Completed" : "Processing"}</Chip>
          )}
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#E5EAF0]">
          <div className="h-full rounded-full bg-[#0CA6B7]" style={{ width: `${p * 100}%` }} />
        </div>
        <ul className="mt-2.5 grid grid-cols-1 gap-1 sm:grid-cols-3">
          {payrollSteps.map(([label, at]) => {
            const ok = p >= at;
            return (
              <li key={label} className="flex items-center gap-1.5 text-[10px]">
                <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full transition-colors ${ok ? "bg-[#0CA6B7] text-white" : "border border-[#CBD5E1]"}`}>
                  {ok && <Check size={8} strokeWidth={3} />}
                </span>
                <span className={ok ? "font-medium text-[#111827]" : "text-[#8493A7]"}>{label}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={`rounded-xl border border-[#E5EAF0] bg-white p-3 ${show(lt >= 3.4)}`}>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
            <BarChart3 size={14} className="text-[#0CA6B7]" /> Reports
          </p>
          <Chip tone="green">Ready</Chip>
        </div>
        <div className="mt-2 flex items-end gap-3">
          <div className="flex h-14 flex-1 items-end gap-1.5">
            {bars.map((h, i) => (
              <span key={i} className="flex-1 rounded-t bg-[#0CA6B7]" style={{ height: `${h * g}%`, opacity: 0.4 + i * 0.15 }} />
            ))}
          </div>
          <ul className="space-y-1 text-[10px] text-[#536B89]">
            <li className="flex items-center gap-1"><FileText size={11} className="text-[#0CA6B7]" /> Attendance report</li>
            <li className="flex items-center gap-1"><FileText size={11} className="text-[#0CA6B7]" /> Payroll summary</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ---------- Steps data ---------- */

const steps = [
  { number: "01", title: "Create Your Account", description: "Sign up and set up your organization in minutes.", url: "app.trakko.si/signup", Scene: SceneSignup },
  { number: "02", title: "Add Your Workforce", description: "Onboard employees, assign roles and define work locations.", url: "app.trakko.si/employees", Scene: SceneWorkforce },
  { number: "03", title: "Manage Daily Operations", description: "Track attendance, leaves, field activity and expenses in real time.", url: "app.trakko.si/dashboard", Scene: SceneOps },
  { number: "04", title: "Run Payroll & Get Insights", description: "Process payroll, ensure compliance and access detailed reports.", url: "app.trakko.si/payroll", Scene: ScenePayroll },
];

/* ---------- Left: step list ---------- */

const StepList = ({ index, lt, onSelect }) => (
  <ol className="space-y-2">
    {steps.map((s, i) => {
      const active = i === index;
      const complete = i < index;
      return (
        <li key={s.number}>
          <button
            type="button"
            onClick={() => onSelect(i)}
            aria-current={active ? "step" : undefined}
            className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
              active ? "border-[#BCE9EC] bg-white shadow-sm" : "border-transparent hover:bg-white/70"
            }`}
          >
            <span className="flex items-start gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                  active ? "bg-[#0CA6B7] text-white" : complete ? "bg-[#0CA6B7]/15 text-[#0CA6B7]" : "bg-[#E6F8FA] text-[#0CA6B7]"
                }`}
              >
                {complete ? <Check size={16} strokeWidth={3} /> : s.number}
              </span>
              <span className="min-w-0">
                <span className={`block text-sm font-semibold ${active ? "text-[#111827]" : "text-[#475569]"}`}>{s.title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-[#8493A7]">{s.description}</span>
              </span>
            </span>
            {active && (
              <span className="mt-3 block h-1 overflow-hidden rounded-full bg-[#E5EAF0]">
                <span className="block h-full rounded-full bg-[#0CA6B7]" style={{ width: `${(lt / SCENE) * 100}%` }} />
              </span>
            )}
          </button>
        </li>
      );
    })}
  </ol>
);

/* ---------- Right: video player ---------- */

const Player = ({ t, index, lt, playing, setPlaying }) => {
  const { Scene } = steps[index];
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-xl shadow-slate-200/70">
      {/* browser bar */}
      <div className="flex items-center gap-3 border-b border-[#E5EAF0] bg-[#F8FAFC] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] text-[#536B89] ring-1 ring-[#E5EAF0]">
          {steps[index].url}
        </span>
        <span className="hidden text-[10px] font-semibold text-[#8493A7] sm:block">Demo data</span>
      </div>

      {/* stage */}
      <div className="h-[350px] overflow-hidden bg-[#FBFDFE] p-4">
        <p className="mb-3 text-[11px] font-semibold text-[#0CA6B7]">
          Step {index + 1} of 4 · {steps[index].title}
        </p>
        <div key={index} className="tk-fade">
          <Scene lt={lt} />
        </div>
      </div>

      {/* controls */}
      <div className="flex items-center gap-3 border-t border-[#E5EAF0] px-3 py-2.5">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause video" : "Play video"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-white transition-colors hover:bg-[#098C9B]"
        >
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
        </button>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#E5EAF0]">
          <span className="block h-full rounded-full bg-[#0CA6B7]" style={{ width: `${(t / TOTAL) * 100}%` }} />
        </span>
        <span className="shrink-0 text-[11px] tabular-nums text-[#8493A7]">
          {fmt(t)} / {fmt(TOTAL)}
        </span>
      </div>
    </div>
  );
};

/* ---------- Section ---------- */

const TargetIcon = () => (
  <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" fill="none" aria-hidden="true">
    <circle cx="17" cy="19" r="12" stroke="#0CA6B7" strokeWidth="2.4" />
    <circle cx="17" cy="19" r="7.5" stroke="#0CA6B7" strokeWidth="2.2" />
    <circle cx="17" cy="19" r="3" fill="#0CA6B7" />
    <path d="M17 19L29 7M29 7H24.5M29 7V11.5" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HowItWorks = () => {
  const rootRef = useRef(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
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

  const index = Math.min(steps.length - 1, Math.floor(t / SCENE));
  const lt = t - index * SCENE;
  const jumpTo = (i) => setT(i * SCENE);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F7FEFF] via-white to-[#F4FCFD] py-10 sm:py-14">
      <style>{`
        @keyframes tk-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @keyframes tk-click{from{transform:scale(.6);opacity:.9}to{transform:scale(2.4);opacity:0}}
        @keyframes tk-blink{50%{opacity:0}}
        .tk-fade{animation:tk-fade .45s ease-out}
        .tk-click{animation:tk-click .5s ease-out both}
        .tk-blink{animation:tk-blink 1s steps(1) infinite}
        @media (prefers-reduced-motion: reduce){.tk-fade,.tk-click,.tk-blink{animation:none}}
      `}</style>

      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#DDF7F9]/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#DDF7F9]/70 blur-3xl" aria-hidden="true" />

      <div ref={rootRef} className="relative mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CBEFF2] bg-[#E8F9FA] px-3.5 py-1.5 text-sm font-semibold text-[#111827]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0CA6B7] text-white">
              <Play size={10} className="ml-0.5 fill-current" />
            </span>
            How It Works
          </span>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
            Get started with TRAKKO in <span className="text-[#0CA6B7]">4 simple steps</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536B89] sm:text-base sm:leading-7">
            Watch how a team sets up, runs daily operations and processes payroll, all in one platform.
          </p>
        </div>

        {/* Video + steps */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-8">
          <div className="order-2 lg:order-1">
            <StepList index={index} lt={lt} onSelect={jumpTo} />
          </div>
          <div className="order-1 lg:order-2">
            <Player t={t} index={index} lt={lt} playing={playing} setPlaying={setPlaying} />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-[#CBEFF2] bg-[#E9F9FA]/90 px-5 py-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left">
              <span className="flex items-center gap-2.5">
                <TargetIcon />
                <span className="text-lg font-extrabold text-[#0F172A]">That&apos;s it!</span>
              </span>
              <span className="hidden h-7 w-px bg-[#C7E6EA] sm:block" aria-hidden="true" />
              <p className="max-w-md text-sm leading-6 text-[#475569]">
                Set up once and manage your entire workforce from a single platform.
              </p>
            </div>

            <Link
              to="/book-a-demo"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/25 transition-colors hover:bg-[#098C9B] sm:w-auto"
            >
              Book a Demo
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;