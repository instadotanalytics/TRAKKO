import { useState } from "react";
import {
  ChevronDown,
  HelpCircle,
  Search,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

const faqs = [
  {
    question: "What is TRAKKO?",
    answer:
      "TRAKKO is an HRMS and workforce management platform designed to help businesses organize employee management, attendance, payroll and everyday workforce activities.",
  },
  {
    question: "Can TRAKKO manage employee attendance?",
    answer:
      "TRAKKO includes attendance management capabilities such as check-in and check-out records, working hours, shifts and location-based attendance features.",
  },
  {
    question: "Does TRAKKO support payroll management?",
    answer:
      "TRAKKO provides payroll-related capabilities to organize employee salary information, salary processing workflows and salary slip records.",
  },
  {
    question: "Can I manage multiple office locations?",
    answer:
      "TRAKKO includes multiple-location and workforce tracking capabilities to help organize employees across different office and field locations.",
  },
  {
    question: "Does TRAKKO include leave and expense management?",
    answer:
      "Yes. TRAKKO includes capabilities for organizing employee leave requests, expense records and travel-related workflows.",
  },
  {
    question: "Can I access workforce reports?",
    answer:
      "TRAKKO supports workforce reporting, including daily, weekly and monthly reporting of employee, attendance and other operational information.",
  },
  {
    question: "Can I request a product demonstration?",
    answer:
      "Yes. You can visit the Book a Demo page and submit your details to request a demonstration of the TRAKKO platform.",
  },
];

const FeaturesFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const filteredFaqs = normalized
    ? faqs.filter(
        (item) =>
          item.question.toLowerCase().includes(normalized) ||
          item.answer.toLowerCase().includes(normalized)
      )
    : faqs;

  const supportCard = (
    <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-5 shadow-lg shadow-slate-300/40 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B8C9] text-white">
          <MessageCircle size={19} />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold">
            <span className="text-white" style={{ color: "#FFFFFF" }}>
              Still Have Questions?
            </span>
          </h3>
          <p className="text-xs text-[#9BC0C6]">
            Our team can walk you through every module.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <a
          href="/book-a-demo"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B8C9] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0CA6B7]"
        >
          Book a Demo
          <ArrowRight size={14} />
        </a>

        <a
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
        >
          Contact Us
        </a>
      </div>
    </div>
  );

  return (
    <section className="overflow-x-hidden bg-[#F7FAFC] py-14 lg:py-20">
      <div className="container-custom">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Left Column: Sticky Intro + Search + Support Card (Desktop) */}
          <div className="min-w-0 lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <HelpCircle size={15} />
              Frequently Asked Questions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Questions About
              <span className="block text-[#0CA6B7]">TRAKKO Features?</span>
            </h2>

            <p className="mt-3.5 text-sm leading-7 text-[#536B89] sm:text-base">
              Find answers to common questions about our workforce management
              platform and its capabilities.
            </p>

            {/* Quick Search Input */}
            <div className="relative mt-6">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8493A7]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search features (e.g. payroll, attendance)..."
                aria-label="Search frequently asked questions"
                className="h-11 w-full rounded-xl border border-[#DCE5ED] bg-white pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0CA6B7] focus:ring-2 focus:ring-[#0CA6B7]/15"
              />
            </div>

            {/* Shown under Search on Desktop only */}
            <div className="hidden lg:block">{supportCard}</div>
          </div>

          {/* Right Column: Interactive Numbered Accordions */}
          <div className="min-w-0">
            <div className="space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-2xl border border-[#E5EAF0] bg-white p-8 text-center">
                  <p className="text-sm font-semibold text-[#111827]">
                    No matching questions found for &ldquo;{query}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mt-3 text-xs font-bold text-[#0CA6B7] hover:underline"
                  >
                    Reset search
                  </button>
                </div>
              ) : (
                filteredFaqs.map((faq, index) => {
                  const isOpen = activeIndex === index;
                  const originalNum = faqs.indexOf(faq) + 1;

                  return (
                    <div
                      key={faq.question}
                      className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                        isOpen
                          ? "border-[#0CA6B7] shadow-md shadow-[#0CA6B7]/10"
                          : "border-[#E5EAF0] hover:border-[#BCE9EC]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        className="flex w-full min-w-0 items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                              isOpen
                                ? "bg-[#0CA6B7] text-white"
                                : "bg-[#EAF9FA] text-[#0CA6B7]"
                            }`}
                          >
                            {String(originalNum).padStart(2, "0")}
                          </span>

                          <span className="min-w-0 break-words text-sm font-bold text-[#111827] sm:text-base">
                            {faq.question}
                          </span>
                        </div>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen
                              ? "bg-[#0CA6B7] text-white"
                              : "bg-[#F8FAFC] text-[#0CA6B7] group-hover:bg-[#EAF9FA]"
                          }`}
                        >
                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>

                      {/* Smooth CSS Grid Accordion Content */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-[#E5EAF0] px-5 pb-5 pt-3.5 sm:px-6 sm:pl-[68px]">
                            <p className="break-words text-sm leading-7 text-[#536B89]">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Shown after all Questions on Mobile only */}
            <div className="lg:hidden">{supportCard}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesFAQ;