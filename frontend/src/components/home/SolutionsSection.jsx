"use client";

import { useState } from "react";
import {
  Building2,
  BriefcaseBusiness,
  ShoppingCart,
  Factory,
  Truck,
  Stethoscope,
  Store,
  Headset,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
} from "lucide-react";

const solutions = [
  {
    icon: Building2,
    title: "Corporate & Office Teams",
    description:
      "Manage employee records, attendance, payroll, shifts and HR activities across your office workforce.",
    benefits: [
      "Centralized employee records",
      "Attendance and leave management",
      "Payroll and salary records",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Field Sales Teams",
    description:
      "Organize field employee activities with location-based attendance, travel records and timesheets.",
    benefits: [
      "Field attendance tracking",
      "Travel and visit records",
      "Timesheet management",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Retail & Distribution",
    description:
      "Coordinate employees working across stores, branches and distribution locations.",
    benefits: [
      "Multiple location management",
      "Shift scheduling",
      "Employee activity records",
    ],
  },
  {
    icon: Factory,
    title: "Manufacturing & Operations",
    description:
      "Keep workforce schedules, attendance, overtime and employee information organized.",
    benefits: [
      "Shift and overtime tracking",
      "Workforce attendance",
      "Operational reports",
    ],
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    description:
      "Manage mobile teams and organize workforce travel, attendance and expense information.",
    benefits: [
      "Field workforce visibility",
      "Travel management",
      "Expense records",
    ],
  },
  {
    icon: Stethoscope,
    title: "Healthcare & Service Teams",
    description:
      "Coordinate employee schedules, shifts, leave requests and workforce records.",
    benefits: [
      "Employee management",
      "Shift and leave tracking",
      "Attendance records",
    ],
  },
  {
    icon: Store,
    title: "Small & Growing Businesses",
    description:
      "Bring everyday HR activities together as your team and business operations grow.",
    benefits: [
      "Employee database",
      "Simplified HR workflows",
      "Workforce reports",
    ],
  },
  {
    icon: Headset,
    title: "Remote & Hybrid Teams",
    description:
      "Organize distributed employees with attendance records, timesheets and team management tools.",
    benefits: [
      "Remote workforce records",
      "Timesheet tracking",
      "Employee requests",
    ],
  },
];

const SolutionsSection = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="overflow-hidden bg-[#F7FAFC] py-14 lg:py-20">
      <style>{`
        @keyframes trakko-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .trakko-marquee-track {
          animation: trakko-marquee 42s linear infinite;
          will-change: transform;
        }
        .trakko-marquee-wrapper:hover .trakko-marquee-track,
        .trakko-marquee-track[data-paused="true"] {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .trakko-marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* Compact Split Header */}
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#0CA6B7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Solutions For Every Team
            </span>

            <h2 className="mt-3.5 text-2xl font-bold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              Workforce Management{" "}
              <span className="text-[#0CA6B7]">That Fits Your Business</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#536B89] sm:text-base">
              Whether your employees work in an office, on the field, across
              branches or remotely, TRAKKO helps organize your workforce
              operations in one place.
            </p>
          </div>

          {/* Scroll Status & Pause Toggle */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="hidden text-xs font-medium text-[#536B89] sm:inline">
              Hover any card to pause
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume auto scroll" : "Pause auto scroll"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] shadow-sm transition hover:border-[#BCE9EC] hover:text-[#0CA6B7]"
            >
              {isPaused ? (
                <>
                  <Play size={13} className="fill-current text-[#0CA6B7]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause size={13} className="text-[#0CA6B7]" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Scroll Marquee */}
      <div className="trakko-marquee-wrapper relative mt-9 overflow-hidden motion-reduce:overflow-x-auto">
        {/* Left & Right Soft Gradient Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F7FAFC] to-transparent sm:w-20 lg:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F7FAFC] to-transparent sm:w-20 lg:w-28" />

        <div
          data-paused={isPaused}
          className="trakko-marquee-track flex w-max py-2"
        >
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 gap-4 pr-4"
            >
              {solutions.map((solution, index) => {
                const Icon = solution.icon;

                return (
                  <article
                    key={`${loopIndex}-${solution.title}`}
                    className="group relative flex w-[295px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-5 transition-all duration-300 hover:border-[#BCE9EC] hover:shadow-lg hover:shadow-[#0CA6B7]/10 sm:w-[320px]"
                  >
                    {/* Top Accent Line */}
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#0CA6B7] transition-transform duration-300 group-hover:scale-x-100" />

                    <div>
                      {/* Icon & Index */}
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7] transition-colors duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white">
                          <Icon size={18} strokeWidth={1.9} />
                        </div>

                        <span className="font-mono text-[11px] font-medium text-[#94A3B8]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="mt-4 text-[15px] font-bold text-[#111827] transition-colors group-hover:text-[#098C9B]">
                        {solution.title}
                      </h3>

                      <p className="mt-1.5 text-[13px] leading-6 text-[#536B89]">
                        {solution.description}
                      </p>
                    </div>

                    {/* Benefits & Link */}
                    <div className="mt-4 border-t border-[#E5EAF0] pt-3.5">
                      <div className="space-y-2">
                        {solution.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center gap-2">
                            <CheckCircle2
                              size={14}
                              className="shrink-0 text-[#0CA6B7]"
                            />
                            <span className="text-xs text-[#536B89]">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>

                      <a
                        href="/solutions"
                        tabIndex={loopIndex === 1 ? -1 : undefined}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0CA6B7] transition-colors hover:text-[#098C9B]"
                      >
                        Explore Solution
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Compact Bottom CTA */}
      <div className="container-custom">
        <div className="mt-8 flex flex-col justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0CA6B7] to-[#098C9B] px-6 py-6 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              One Platform. Different Teams. Better Coordination.
            </h3>

            <p className="mt-1.5 text-sm leading-6 text-white/85">
              Explore how TRAKKO can help organize your business&apos;s
              workforce management activities.
            </p>
          </div>

          <a
            href="/book-a-demo"
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0CA6B7] shadow-sm transition hover:bg-[#F0FBFC] lg:self-auto"
          >
            Book a Free Demo
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;