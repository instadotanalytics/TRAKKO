import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Wallet,
  CalendarCheck,
  MapPin,
  Clock,
  FileText,
  Plane,
  Receipt,
  CalendarDays,
  BarChart3,
  ShieldCheck,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  { group: "People", icon: Users, title: "Employee Management", description: "Manage employee profiles, documents, departments, designations and employment records from one place." },
  { group: "Pay & Records", icon: Wallet, title: "Payroll Management", description: "Organize salary processing, salary slips and payroll records with a streamlined workflow." },
  { group: "Time & Field", icon: CalendarCheck, title: "Attendance Management", description: "Track employee attendance, check-in, check-out and working hours with ease." },
  { group: "Time & Field", icon: MapPin, title: "Geo-Fencing & Location Tracking", description: "Support location-based attendance and visibility across multiple office locations and field teams." },
  { group: "Time & Field", icon: Clock, title: "Shift & Overtime Management", description: "Manage employee shifts, working schedules, overtime entries and attendance records." },
  { group: "People", icon: FileText, title: "Leave Management", description: "Handle leave applications, approval workflows, leave balances and employee leave records." },
  { group: "Time & Field", icon: Plane, title: "Travel Management", description: "Organize employee travel requests, travel details and field movement records." },
  { group: "Pay & Records", icon: Receipt, title: "Expense Management", description: "Maintain employee expense submissions, expense records and approval workflows." },
  { group: "Time & Field", icon: CalendarDays, title: "Timesheet Management", description: "Record and review employee work hours through daily, weekly and monthly timesheets." },
  { group: "Pay & Records", icon: BarChart3, title: "Reports & Analytics", description: "Review daily, weekly and monthly reports covering workforce and operational activities." },
  { group: "Pay & Records", icon: ShieldCheck, title: "PF & ESIC Records", description: "Maintain employee-related PF and ESIC information as part of your HR records." },
  { group: "People", icon: MessageSquare, title: "Employee Requests & Complaints", description: "Provide a structured way to submit, manage and track employee requests and HR complaints." },
];

const categories = ["All", "People", "Time & Field", "Pay & Records"];

const FeaturesSection = () => {
  const scrollerRef = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [active, setActive] = useState("All");
  const [dragging, setDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [thumb, setThumb] = useState({ w: 100, x: 0 });

  const visible = active === "All" ? features : features.filter((f) => f.group === active);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const w = max > 0 ? (el.clientWidth / el.scrollWidth) * 100 : 100;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setThumb({ w, x: max > 0 ? (el.scrollLeft / max) * (100 - w) : 0 });
  }, []);

  const step = (dir) => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = el.firstElementChild.getBoundingClientRect().width;
    const gap = 16; 
    el.scrollBy({ left: dir * (cardWidth + gap), behavior: "smooth" });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 });
    requestAnimationFrame(update);
  }, [active, update]);

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) scrollerRef.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (!drag.current.down) return;
    drag.current.down = false;
    setDragging(false);
  };
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const arrow =
    "flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-all duration-200 hover:border-teal-500 hover:text-teal-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-500";

  return (
    <section className="relative overflow-hidden bg-slate-50/60 py-12 sm:py-16">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute left-0 top-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-400/5 blur-3xl" />

      <style>{`
        .tk-noscroll::-webkit-scrollbar { display: none; }
        .tk-noscroll { -ms-overflow-style: none; scrollbar-width: none; }
        .fade-mask { 
          mask-image: linear-gradient(to right, transparent, black 1%, black 99%, transparent); 
          -webkit-mask-image: linear-gradient(to right, transparent, black 1%, black 99%, transparent); 
        }
      `}</style>

      <div className="relative mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-600">
              Powerful Modules
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-teal-500 to-cyan-600 bg-clip-text text-transparent">
                manage your workforce
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
              From onboarding to payroll, attendance and reporting, in one unified platform.
            </p>
          </div>

          <Link
            to="/features"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800"
          >
            Explore all features
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Professional Categories & Navigation */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="tk-noscroll -mx-4 flex w-full gap-1 overflow-x-auto rounded-xl bg-slate-100/80 p-1 px-4 sm:mx-0 sm:w-auto sm:px-1" role="tablist">
            {categories.map((c) => {
              const on = c === active;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(c)}
                  className={`flex shrink-0 items-center justify-center rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
                    on
                      ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                      : "text-slate-500 hover:bg-slate-200/50 hover:text-slate-700"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" onClick={() => step(-1)} disabled={!canPrev} aria-label="Previous" className={arrow}>
              <ChevronLeft size={16} />
            </button>
            <button type="button" onClick={() => step(1)} disabled={!canNext} aria-label="Next" className={arrow}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Compact Single-Row Scroller */}
        <div className="fade-mask relative mt-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            ref={scrollerRef}
            onScroll={update}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={onClickCapture}
            role="region"
            aria-label="Features"
            tabIndex={0}
            className={`tk-noscroll flex gap-4 overflow-x-auto pb-4 pt-2 ${
              dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory sm:cursor-grab"
            }`}
          >
            {visible.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.title}
                  to="/features"
                  draggable={false}
                  className="group relative flex w-[75vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:border-teal-400/50 hover:shadow-md sm:w-[320px] sm:p-5 sm:snap-start"
                >
                  <div className="relative z-10">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 transition-colors group-hover:bg-teal-500 group-hover:text-white group-hover:ring-0 sm:h-10 sm:w-10">
                      <Icon size={18} strokeWidth={2} className="sm:h-5 sm:w-5" />
                    </span>
                    
                    <h3 className="mt-3 pr-4 text-[15px] font-bold leading-tight text-slate-800 sm:mt-4 sm:text-base">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-500 sm:mt-2">
                      {f.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 relative z-10">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {f.group}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors group-hover:bg-teal-50 group-hover:text-teal-600">
                      <ArrowUpRight size={14} strokeWidth={2.5} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Dynamic Scroll Indicator Line (Hidden on Desktop, shows on Mobile) */}
        <div className="flex items-center justify-between gap-4 px-4 sm:hidden">
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-slate-200/80 max-w-[120px]">
            <div
              className="absolute inset-y-0 rounded-full bg-teal-500 transition-[left,width] duration-100"
              style={{ width: `${thumb.w}%`, left: `${thumb.x}%` }}
            />
          </div>
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Scroll →
          </span>
        </div>

        {/* Clean Compliance Note */}
        <div className="mt-6 flex justify-center">
          <p className="flex max-w-2xl items-start gap-2.5 rounded-xl bg-white/60 px-4 py-3 text-[12px] leading-relaxed text-slate-500 ring-1 ring-slate-200/60 sm:items-center">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-500 sm:mt-0" />
            <span>
              TRAKKO provides tools to organize HR records. Statutory calculations and compliance obligations should be verified according to applicable laws.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;