import { useCallback, useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Clock3,
  Users,
  BarChart3,
  MapPin,
  Wallet,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Centralized HR Management",
    description:
      "Keep employee information, HR activities and workforce records organized in one place.",
  },
  {
    icon: Clock3,
    title: "Smart Attendance Tracking",
    description:
      "Manage attendance, shifts, overtime and working hours with greater visibility.",
  },
  {
    icon: Users,
    title: "Complete Employee Management",
    description:
      "Manage employee profiles, requests, leave applications and daily HR operations.",
  },
  {
    icon: BarChart3,
    title: "Actionable Reports",
    description:
      "Get daily, weekly and monthly workforce reports to understand business operations.",
  },
  {
    icon: MapPin,
    title: "Location-Based Tracking",
    description:
      "Monitor field teams, office locations and location-based attendance activities.",
  },
  {
    icon: Wallet,
    title: "Payroll & Expense Management",
    description:
      "Organize salary processing, payslips, expenses and employee-related financial records.",
  },
];

const GAP = 16; // gap-4
const AUTOPLAY_MS = 4000;

const TrustSection = () => {
  const scrollerRef = useRef(null);
  const pausedRef = useRef(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  const scrollByCard = useCallback((dir) => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.offsetWidth + GAP;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  // Gentle autoplay: pauses on hover, focus and touch; off for reduced motion
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => {
      const el = scrollerRef.current;
      if (!el || pausedRef.current) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else scrollByCard(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [scrollByCard]);

  const pause = () => (pausedRef.current = true);
  const resume = () => (pausedRef.current = false);

  const arrowClass =
    "flex h-9 w-9 items-center justify-center rounded-full border border-[#E5EAF0] bg-white text-[#536B89] transition-colors hover:border-[#0CA6B7] hover:text-[#0CA6B7] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E5EAF0] disabled:hover:text-[#536B89]";

  return (
    <section className="bg-[#F7FAFC] py-10 sm:py-12 lg:py-16">
      <style>{`.tk-noscroll{scrollbar-width:none;-ms-overflow-style:none}.tk-noscroll::-webkit-scrollbar{display:none}`}</style>

      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Heading + arrows */}
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0CA6B7]">Why choose TRAKKO</p>
            <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111827] sm:text-3xl">
              Everything your workforce needs, all in one platform
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#536B89] sm:text-base">
              HR, employees and day-to-day operations in a single place.
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => scrollByCard(-1)} disabled={!canPrev} aria-label="Previous" className={arrowClass}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => scrollByCard(1)} disabled={!canNext} aria-label="Next" className={arrowClass}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal scroller */}
        <div
          ref={scrollerRef}
          onScroll={update}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          onTouchStart={pause}
          onTouchEnd={resume}
          role="region"
          aria-label="Platform highlights"
          tabIndex={0}
          className="tk-noscroll -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-1 sm:mx-0 sm:scroll-px-0 sm:px-0"
        >
          {trustPoints.map((point) => {
            const Icon = point.icon;
            return (
              <article
                key={point.title}
                className="group w-[260px] shrink-0 snap-start rounded-xl border border-[#E5EAF0] bg-white p-5 transition-colors hover:border-[#BCE9EC] sm:w-[290px] lg:w-[calc((100%-3rem)/4)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7] transition-colors group-hover:bg-[#0CA6B7] group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#111827]">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#536B89]">{point.description}</p>
              </article>
            );
          })}
        </div>

        {/* Scroll progress */}
        <div className="mx-auto mt-4 h-1 w-24 overflow-hidden rounded-full bg-[#E5EAF0]" aria-hidden="true">
          <div
            className="h-full w-1/3 rounded-full bg-[#0CA6B7] transition-transform duration-200"
            style={{ transform: `translateX(${progress * 200}%)` }}
          />
        </div>

        {/* Bottom message */}
        <div className="mt-8 rounded-xl border border-[#BCE9EC] bg-white px-5 py-5 text-center sm:px-8">
          <h3 className="text-base font-bold text-[#111827] sm:text-lg">
            One platform to simplify your everyday operations
          </h3>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm leading-6 text-[#536B89]">
            Bring attendance, payroll, employee management, field tracking and reporting together with TRAKKO.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;