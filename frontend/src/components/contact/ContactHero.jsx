import { ArrowRight, MessageCircle, Mail } from "lucide-react";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7FAFC]">
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-30"
      />
      
      {/* Soft Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#0CA6B7]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="container-custom relative z-10 py-16 text-center sm:py-20 md:py-24">
        {/* Eyebrow Pill */}
        <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] shadow-sm sm:text-sm">
          <MessageCircle size={15} className="shrink-0" />
          Contact TRAKKO
        </span>

        {/* Editorial Headline */}
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl md:text-6xl">
          Let's Talk About Your{" "}
          <span className="relative inline-block text-[#0CA6B7]">
            Workforce Needs
            <svg
              viewBox="0 0 260 12"
              className="absolute -bottom-1 left-0 mt-1 h-2 w-full sm:-bottom-2"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 8.5C75 2.5 180 1.5 257 6.5"
                stroke="#0CA6B7"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#536B89] sm:text-lg sm:leading-8">
          Have questions about TRAKKO? Our team can help you understand the
          platform and find the right workforce management solution for your
          business.
        </p>

        {/* CTA Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#contact-form"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(12,166,183,0.65)] transition hover:bg-[#0B93A2] active:scale-[0.99] sm:w-auto sm:text-base"
          >
            Get in Touch
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>

          <a
            href="mailto:hello@trakko.com"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-6 py-3.5 text-sm font-semibold text-[#536B89] transition hover:border-[#0CA6B7]/45 hover:text-[#0CA6B7] active:scale-[0.99] sm:w-auto sm:text-base"
          >
            <Mail size={17} />
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;