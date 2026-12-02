import { useState } from "react";
import { Mail, ArrowRight, CheckCircle2, ShieldCheck, Sparkles, BellRing } from "lucide-react";

const perks = [
  { icon: Sparkles, label: "Weekly insights" },
  { icon: BellRing, label: "No spam, ever" },
  { icon: ShieldCheck, label: "Unsubscribe anytime" },
];

const BlogNewsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Newsletter backend integration is pending.
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#DCE5ED] bg-white shadow-[0_24px_60px_-30px_rgba(12,166,183,0.35)]">
          
          {/* Decorative backdrop (Dot Grid Only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:22px_22px] opacity-25"
          />

          <div className="relative z-10 grid gap-8 p-7 sm:p-10 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 md:p-12">
            {/* Left: copy */}
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#EAF9FA] px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7]">
                <Mail size={14} />
                TRAKKO Newsletter
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl md:text-4xl">
                Stay Updated With{" "}
                <span className="relative inline-block text-[#0CA6B7]">
                  TRAKKO
                  <svg
                    viewBox="0 0 120 10"
                    className="mt-0.5 h-2 w-full"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7C35 2.5 85 2 118 6"
                      stroke="#0CA6B7"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#536B89] sm:text-base sm:leading-7 md:mx-0">
                Get useful insights about HR management, workforce technology
                and employee management — delivered straight to your inbox.
              </p>

              {/* Trust row */}
              <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:justify-start">
                {perks.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#536B89]"
                  >
                    <Icon size={14} className="text-[#0CA6B7]" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form card */}
            <div className="rounded-2xl border border-[#E5EAF0] bg-[#F7FAFC] p-5 sm:p-6">
              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF9FA] text-[#0CA6B7] ring-1 ring-[#BCE9EC]">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#111827]">
                    You're subscribed!
                  </h3>
                  <p className="mt-1 text-sm text-[#536B89]">
                    Thanks for joining — watch your inbox for fresh insights.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-base font-bold text-[#111827]">
                    Join the newsletter
                  </h3>
                  <p className="mt-1 text-xs text-[#536B89]">
                    One email a week. Unsubscribe anytime.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                    <div className="relative">
                      <Mail
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8493A7]"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        aria-label="Email address"
                        className="w-full rounded-xl border border-[#E5EAF0] bg-white py-3.5 pl-11 pr-4 text-sm text-[#111827] outline-none transition placeholder:text-[#8493A7] focus:border-[#0CA6B7] focus:ring-4 focus:ring-[#0CA6B7]/10"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(12,166,183,0.65)] transition hover:bg-[#0B93A2] active:scale-[0.99]"
                    >
                      Subscribe
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                  </form>

                  <p className="mt-3 text-center text-[11px] leading-5 text-[#8493A7]">
                    By subscribing you agree to receive occasional emails from
                    TRAKKO.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogNewsletter;