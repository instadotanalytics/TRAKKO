import { useState, useEffect } from "react";
import { ArrowRight, Mail, MessageCircle, Headphones, Clock, CheckCircle2 } from "lucide-react";

const ContactHero = () => {
  const [visibleMessages, setVisibleMessages] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    let timeoutIds = [];

    const runChatSequence = () => {
      if (isCancelled) return;
      setVisibleMessages(0);
      
      timeoutIds.push(setTimeout(() => setVisibleMessages(1), 600));
      timeoutIds.push(setTimeout(() => setVisibleMessages(2), 2000));
      timeoutIds.push(setTimeout(() => setVisibleMessages(3), 3600));
      
      timeoutIds.push(setTimeout(runChatSequence, 10000));
    };

    runChatSequence();

    return () => {
      isCancelled = true;
      timeoutIds.forEach(clearTimeout);
    };
  }, []);

  return (
    /* Background is now pure white */
    <section className="relative flex min-h-screen flex-col justify-start overflow-hidden bg-white pb-10 pt-6 sm:min-h-0 sm:pb-24 sm:pt-16 lg:py-20">
      
      <div className="container-custom relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          
          {/* LEFT COLUMN */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            
            {/* Eyebrow Pill */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BCE9EC] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7] shadow-sm sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <MessageCircle size={13} className="shrink-0" />
              Contact TRAKKO
            </span>

            {/* Headline */}
            <h1 className="mt-4 text-[32px] font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:text-5xl lg:text-[52px]">
              Let's Talk About Your <br className="hidden sm:block" />
              <span className="relative inline-block text-[#0CA6B7]">
                Workforce Needs
                <svg
                  viewBox="0 0 260 12"
                  className="absolute -bottom-1 left-0 mt-0.5 h-2 w-full sm:-bottom-2 sm:h-2.5"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C75 2.5 180 1.5 257 6.5"
                    stroke="#0CA6B7"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtext */}
            <p className="mt-4 max-w-lg text-[13px] leading-6 text-[#536B89] sm:mt-5 sm:text-base sm:leading-8">
              Have questions about TRAKKO? Our team can help you understand the
              platform and find the right workforce management solution for your
              business.
            </p>

            {/* 1-Column Checklist Grid on Mobile */}
            <div className="mt-6 flex w-full max-w-lg flex-col gap-2 sm:grid sm:grid-cols-2 sm:gap-2.5">
              {[
                "No commitment required",
                "Dedicated human support",
                "Secure & private",
                "Fast response time",
              ].map((item) => (
                <div
                  key={item}
                  className="group relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 shadow-sm transition-all duration-300 hover:border-[#BCE9EC] hover:shadow-md"
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF9FA] text-[#0CA6B7]">
                    <CheckCircle2 size={12} strokeWidth={3} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#334155]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex w-full flex-col items-center gap-3 sm:mt-8 sm:w-auto sm:flex-row">
              <a
                href="#contact-form"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(12,166,183,0.6)] transition-all hover:bg-[#0B93A2] active:scale-[0.98] sm:w-auto sm:py-3.5 sm:text-base"
              >
                Get in Touch
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="mailto:hello@trakko.com"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#0CA6B7] bg-white px-6 py-2.5 text-sm font-bold text-[#0CA6B7] transition-all hover:bg-[#F0FBFC] active:scale-[0.98] sm:w-auto sm:py-3 sm:text-base"
              >
                <Mail size={18} />
                Email Us
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Chat Box */}
          <div className="relative mx-auto mt-4 w-full max-w-[340px] lg:ml-auto lg:mr-0 sm:mt-0 sm:max-w-[420px]">
            
            <div className="relative animate-[float_6s_ease-in-out_infinite] overflow-hidden rounded-[1.5rem] border border-[#E5EAF0] bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:[animation-play-state:paused]">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#E5EAF0] bg-white/90 p-3.5 backdrop-blur-md sm:p-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#0CA6B7] text-white sm:h-10 sm:w-10">
                    <Headphones size={18} className="sm:size-5" />
                    <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white sm:h-3 sm:w-3"></span>
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-[#111827] sm:text-sm">
                      TRAKKO Support
                    </h3>
                    <p className="text-[10px] font-medium text-[#536B89] sm:text-[11px]">
                      Online • Replies in minutes
                    </p>
                  </div>
                </div>
              </div>

              {/* Chat Area */}
              <div className="relative bg-[#F8FAFC] p-3.5 sm:p-4">
                <div className="pointer-events-none invisible space-y-3 opacity-0 sm:space-y-4" aria-hidden="true">
                  <div className="rounded-xl rounded-tl-sm border border-[#E5EAF0] bg-white p-2.5 text-[11px] sm:p-3 sm:text-[13px]">Hi there! 👋 How can we help you with your workforce management today?</div>
                  <div className="ml-auto w-fit rounded-xl rounded-tr-sm bg-[#0CA6B7] p-2.5 text-[11px] sm:p-3 sm:text-[13px]">I'd like to request a product demo for my team.</div>
                  <div className="rounded-xl rounded-tl-sm border border-[#E5EAF0] bg-white p-2.5 text-[11px] sm:p-3 sm:text-[13px]">Absolutely! Fill out the form below and our team will reach out shortly.</div>
                </div>

                <div className="absolute inset-0 flex flex-col space-y-3 p-3.5 sm:space-y-4 sm:p-4">
                  <div className={`w-full rounded-xl rounded-tl-sm border border-[#E5EAF0] bg-white p-2.5 text-[11px] leading-5 text-[#334155] shadow-sm transition-all duration-500 sm:p-3 sm:text-[13px] ${visibleMessages >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                    Hi there! 👋 How can we help you with your workforce management today?
                  </div>
                  <div className={`ml-auto w-fit rounded-xl rounded-tr-sm bg-[#0CA6B7] p-2.5 text-[11px] font-medium text-white shadow-sm transition-all duration-500 sm:p-3 sm:text-[13px] ${visibleMessages >= 2 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                    I'd like to request a product demo for my team.
                  </div>
                  <div className={`w-full rounded-xl rounded-tl-sm border border-[#E5EAF0] bg-white p-2.5 text-[11px] leading-5 text-[#334155] shadow-sm transition-all duration-500 sm:p-3 sm:text-[13px] ${visibleMessages >= 3 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                    Absolutely! Fill out the form below and our team will reach out shortly.
                  </div>
                </div>
              </div>

              {/* Agent Profile Footer */}
              <div className="border-t border-[#E5EAF0] bg-white p-3 sm:p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF9FA] text-[10px] font-bold text-[#0CA6B7] sm:h-8 sm:w-8 sm:text-xs">
                      R
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-[#111827] sm:text-xs">Rahul is available</p>
                      <p className="text-[9px] text-[#8493A7] sm:text-[10px]">Typically replies instantly</p>
                    </div>
                  </div>
                  <button className="rounded-lg bg-[#F0FBFC] px-2.5 py-1 text-[10px] font-bold text-[#0CA6B7] hover:bg-[#0CA6B7] hover:text-white transition-colors sm:px-3 sm:py-1.5 sm:text-[11px]">
                    Start Chat
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* WATER WAVE EFFECT (Kept as requested) */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0">
        <svg
          viewBox="0 0 1440 160"
          className="h-[60px] w-full sm:h-[140px]"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,96L48,85.3C96,74.7,192,53,288,64C384,75,480,117,576,128C672,139,768,139,864,128C960,117,1056,96,1152,80C1248,64,1344,53,1392,48L1440,42.7L1440,160L0,160Z"
            fill="#BCE9EC"
            fillOpacity="0.5"
          />
          <path
            d="M0,128L48,122.7C96,117,192,107,288,112C384,117,480,139,576,144C672,149,768,139,864,128C960,117,1056,96,1152,90.7C1248,85,1344,96,1392,101.3L1440,106.7L1440,160L0,160Z"
            fill="#EAF9FA"
          />
        </svg>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
};

export default ContactHero;