import { ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";

const highlights = [
  "Employees",
  "Attendance",
  "Payroll",
  "Daily Operations",
];

const SolutionsCTA = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-white">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0CA6B7] via-[#0E97B3] to-[#1688B5] px-5 py-8 shadow-xl shadow-[#0CA6B7]/20 sm:px-8 sm:py-10 lg:px-12 lg:py-11">
          {/* Subtle architectural dot pattern & soft ambient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:20px_20px] opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left: Copy */}
            <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm sm:text-sm">
                <MessageCircle size={15} className="shrink-0" />
                Get Started with TRAKKO
              </span>

              <h2
                style={{ color: "#FFFFFF" }}
                className="mt-3.5 break-words text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
              >
                Ready to Simplify Your Workforce Management?
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/90 sm:text-base sm:leading-7 lg:mx-0">
                Discover how TRAKKO can help organize your employees,
                attendance, payroll and daily workforce operations.
              </p>
            </div>

            {/* Right: Frosted Glass Action Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-white/25 bg-white/15 p-4 backdrop-blur-md sm:p-5">
                {/* Compact 2x2 Highlights */}
                <div className="grid grid-cols-2 gap-2">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="flex min-w-0 items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-cyan-100"
                      />
                      <span className="min-w-0 break-words">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Side-by-Side Buttons (Mobile & Desktop) */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                  <a
                    href="/book-a-demo"
                    className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3 py-3 text-xs font-bold text-[#0CA6B7] shadow-md shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-cyan-50 sm:px-5 sm:py-3.5 sm:text-sm"
                  >
                    Book a Demo
                    <ArrowRight
                      size={16}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>

                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/40 bg-white/10 px-3 py-3 text-xs font-semibold text-white transition hover:border-white hover:bg-white/20 sm:px-5 sm:py-3.5 sm:text-sm"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsCTA;