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
const GAP = 12; // gap-3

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
    el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + GAP), behavior: "smooth" });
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

  // Mouse drag to scroll (touch and trackpad already scroll natively)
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
    "flex h-8 w-8 items-center justify-center rounded-full border border-[#E5EAF0] bg-white text-[#536B89] transition-colors hover:border-[#0CA6B7] hover:text-[#0CA6B7] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E5EAF0] disabled:hover:text-[#536B89]";

  return (
    <section className="bg-white py-10 sm:py-12 lg:py-16">
      <style>{`.tk-noscroll{scrollbar-width:none;-ms-overflow-style:none}.tk-noscroll::-webkit-scrollbar{display:none}`}</style>

      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#111827] sm:text-3xl">
              Everything you need to manage your workforce
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#536B89] sm:text-base">
              From onboarding to payroll, attendance and reporting, in one platform.
            </p>
          </div>

          <Link
            to="/features"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#0CA6B7] transition-colors hover:text-[#098C9B]"
          >
            Explore all features
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Filters + arrows */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="tk-noscroll -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Feature categories">
            {categories.map((c) => {
              const count = c === "All" ? features.length : features.filter((f) => f.group === c).length;
              const on = c === active;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(c)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    on
                      ? "border-[#0CA6B7] bg-[#0CA6B7] text-white"
                      : "border-[#E5EAF0] bg-white text-[#536B89] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                  }`}
                >
                  {c}
                  <span className={`text-xs ${on ? "text-white/80" : "text-[#8493A7]"}`}>{count}</span>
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

        {/* Two-row horizontal scroller */}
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
          className={`tk-noscroll -mx-4 mt-4 grid auto-cols-[82%] grid-flow-col grid-rows-2 gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 sm:mx-0 sm:auto-cols-[300px] sm:scroll-px-0 sm:px-0 lg:auto-cols-[calc((100%-1.5rem)/3)] xl:auto-cols-[calc((100%-2.25rem)/4)] ${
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
                className="group relative flex snap-start gap-3 rounded-xl border border-[#E5EAF0] bg-white p-4 transition-colors hover:border-[#0CA6B7]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7] transition-colors group-hover:bg-[#0CA6B7] group-hover:text-white">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="min-w-0">
                  <span className="block pr-4 text-sm font-semibold text-[#111827]">{f.title}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#536B89]">{f.description}</span>
                </span>
                <ArrowUpRight
                  size={14}
                  className="absolute right-3 top-3 text-[#B0BECF] transition-colors group-hover:text-[#0CA6B7]"
                />
              </Link>
            );
          })}
        </div>

        {/* Progress */}
        <div className="mt-3 flex items-center gap-3">
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#E5EAF0]" aria-hidden="true">
            <div
              className="absolute inset-y-0 rounded-full bg-[#0CA6B7] transition-[left,width] duration-150"
              style={{ width: `${thumb.w}%`, left: `${thumb.x}%` }}
            />
          </div>
          <span className="shrink-0 text-xs text-[#8493A7]">
            {visible.length} of {features.length} features
          </span>
        </div>

        {/* Compliance note */}
        <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-[#8493A7]">
          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#0CA6B7]" />
          TRAKKO provides tools to organize HR and workforce records. Statutory calculations, filings and
          compliance obligations should be verified according to applicable laws and business requirements.
        </p>
      </div>
    </section>
  );
};

export default FeaturesSection;