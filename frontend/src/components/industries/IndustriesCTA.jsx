import { ArrowRight, MessageCircle } from "lucide-react";

const sectors = [
  "Corporate",
  "Retail",
  "Manufacturing",
  "Logistics",
  "Healthcare",
  "& More",
];

const IndustriesCTA = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-white">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0CA6B7] via-[#0E97B3] to-[#1688B5] px-5 py-7 shadow-xl shadow-[#0CA6B7]/20 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
          {/* Subtle Dot Grid & Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:20px_20px] opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
          />

          {/* Desktop Concentric Glass Rings Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-1/2 hidden h-80 w-80 -translate-y-1/2 rounded-full border border-white/15 lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full border border-white/20 bg-white/[0.04] lg:block"
          />

          <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline & Copy */}
            <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm sm:text-sm">
                <MessageCircle size={15} className="shrink-0" />
                Industry Solutions
              </span>

              <h2
                style={{ color: "#FFFFFF" }}
                className="mt-3 break-words text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-[34px]"
              >
                Find the Right Workforce Solution for Your Industry
              </h2>

              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-white/90 sm:text-base sm:leading-7 lg:mx-0">
                Discover how TRAKKO can help organize your workforce and
                simplify everyday HR operations.
              </p>
            </div>

            {/* MOBILE RIGHT BLOCK (Kept Unchanged) */}
            <div className="min-w-0 border-t border-white/20 pt-5 lg:hidden">
              <p className="text-center text-xs font-semibold uppercase tracking-wider text-cyan-100">
                Built for teams across
              </p>

              <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
                {sectors.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                  >
                    {sector}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href="/book-a-demo"
                  className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#0CA6B7] shadow-md shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-cyan-50"
                >
                  Book a Demo
                  <ArrowRight
                    size={16}
                    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/45 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* DESKTOP RIGHT BLOCK: Clean, Simple & Architectural */}
            <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-end lg:gap-3.5">
              <a
                href="/book-a-demo"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0CA6B7] shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                Book a Demo
                <ArrowRight
                  size={17}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white hover:bg-white/20"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesCTA;