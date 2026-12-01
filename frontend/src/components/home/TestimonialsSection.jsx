import { useEffect, useState } from "react";
import {
  Star,
  Quote,
  ArrowRight,
  MessageSquareQuote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Container from "../common/Container";

const testimonials = [
  {
    name: "Customer Name",
    role: "HR Manager",
    company: "Company Name",
    focus: "HR & Attendance",
    initials: "CN",
    rating: 5,
    feedback:
      "Add your approved customer feedback here about employee management, attendance tracking and everyday HR operations.",
  },
  {
    name: "Customer Name",
    role: "Business Owner",
    company: "Company Name",
    focus: "Workforce Operations",
    initials: "CN",
    rating: 5,
    feedback:
      "Add an authentic customer experience here describing how TRAKKO supports workforce management and business operations.",
  },
  {
    name: "Customer Name",
    role: "Operations Manager",
    company: "Company Name",
    focus: "Field & Reporting",
    initials: "CN",
    rating: 5,
    feedback:
      "Add verified feedback here about attendance, field employee tracking, reporting and workforce coordination.",
  },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="w-full overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <Container>
        {/* Compact Split Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7]">
              <MessageSquareQuote size={14} />
              Customer Testimonials
            </span>

            <h2 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              What Our Customers{" "}
              <span className="text-[#0CA6B7]">Say About TRAKKO</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#536B89]">
            Customer experiences and feedback help us continually improve
            workforce management across teams.
          </p>
        </div>

        {/* Interactive Spotlight + Selector Layout */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]"
        >
          {/* Left: Featured Editorial Spotlight Card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CBEFF2] bg-gradient-to-br from-[#F0FBFC] via-white to-[#F7FAFC] p-6 shadow-sm sm:p-8">
            {/* Subtle Background Quote Watermark */}
            <Quote
              size={110}
              strokeWidth={1.2}
              className="pointer-events-none absolute -right-3 -top-3 text-[#0CA6B7]/10"
              aria-hidden="true"
            />

            <div>
              {/* Top Meta Row */}
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-0.5 rounded-full border border-[#E5EAF0] bg-white px-2.5 py-1 shadow-xs">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        fill="#FBBF24"
                        className="text-[#FBBF24]"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#EAF9FA] px-2.5 py-1 text-[11px] font-semibold text-[#0CA6B7]">
                    {current.focus}
                  </span>
                </div>

                <span className="font-mono text-xs font-semibold text-[#8493A7]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>
              </div>

              {/* Quote Copy */}
              <blockquote className="relative mt-6 text-base font-medium leading-7 text-[#111827] sm:text-xl sm:leading-8">
                &ldquo;{current.feedback}&rdquo;
              </blockquote>
            </div>

            {/* Author + Navigation Controls */}
            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAF0] pt-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0CA6B7] text-sm font-bold text-white shadow-sm shadow-[#0CA6B7]/25">
                  {current.initials}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#111827]">
                    {current.name}
                  </h3>
                  <p className="text-xs text-[#536B89]">
                    {current.role} &middot;{" "}
                    <span className="font-semibold text-[#0CA6B7]">
                      {current.company}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE5ED] bg-white text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE5ED] bg-white text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </article>

          {/* Right: Interactive Reviewer Selector Stack */}
          <div className="flex flex-col justify-between gap-3">
            {testimonials.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={`${item.role}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`group relative flex w-full flex-1 items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[#0CA6B7] bg-white shadow-md shadow-[#0CA6B7]/10"
                      : "border-[#E5EAF0] bg-[#F7FAFC] hover:border-[#BCE9EC] hover:bg-white"
                  }`}
                >
                  {/* Active Left Indicator */}
                  <span
                    className={`absolute inset-y-0 left-0 w-1 transition-colors ${
                      isActive ? "bg-[#0CA6B7]" : "bg-transparent"
                    }`}
                  />

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      isActive
                        ? "bg-[#0CA6B7] text-white"
                        : "bg-[#DDF5F6] text-[#0CA6B7]"
                    }`}
                  >
                    {item.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-[#111827]">
                        {item.name}
                      </p>

                      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#536B89]">
                        <Star
                          size={12}
                          fill="#FBBF24"
                          className="text-[#FBBF24]"
                        />
                        {item.rating}.0
                      </span>
                    </div>

                    <p className="mt-0.5 text-xs text-[#536B89]">
                      {item.role} &middot;{" "}
                      <span className="font-medium text-[#0CA6B7]">
                        {item.company}
                      </span>
                    </p>

                    <p className="mt-1.5 truncate text-xs text-[#8493A7]">
                      &ldquo;{item.feedback}&rdquo;
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Sample Notice & CTA Strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5EAF0] bg-[#F7FAFC] px-5 py-3.5 sm:flex-row sm:px-6">
          <p className="text-center text-xs leading-5 text-[#8493A7] sm:text-left">
            Sample testimonial layout — replace with verified customer reviews
            and approved customer details before publishing.
          </p>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#098D9B] sm:text-sm"
          >
            Share Your Experience
            <ArrowRight size={15} />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default TestimonialsSection;