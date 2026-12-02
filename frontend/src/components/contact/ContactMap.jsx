import { MapPin, Navigation, ExternalLink, Building2, Landmark, Trees } from "lucide-react";

const ContactMap = () => {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-custom">
        
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
            Find Us
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Our Location
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#536B89] sm:text-base">
            Visit our headquarters or get in touch with our team.
          </p>
        </div>

        {/* Map Container */}
        <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] lg:flex-row lg:items-stretch">
          
          {/* Left: Professional Map Area */}
          <div className="relative min-h-[320px] flex-1 overflow-hidden bg-[#F4F7F9] sm:min-h-[400px]">
            
            {/* Base Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] to-[#EEF4F7]" />
            
            {/* Clean Grid Lines */}
            <div 
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #E2E8F0 1px, transparent 1px),
                  linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)
                `,
                backgroundSize: '48px 48px',
              }}
            />

            {/* Professional Curved Roads */}
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              {/* Main Road */}
              <path d="M -50 150 Q 250 100, 500 200 T 900 100" fill="none" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />
              <path d="M -50 150 Q 250 100, 500 200 T 900 100" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
              
              {/* Secondary Road */}
              <path d="M 200 -50 Q 250 200, 150 450" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
              <path d="M 200 -50 Q 250 200, 150 450" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            {/* Subtle Professional Landmarks (Icons) */}
            <div className="absolute left-[15%] top-[25%] flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#94A3B8] shadow-sm ring-1 ring-[#E2E8F0]">
              <Landmark size={18} />
            </div>
            <div className="absolute bottom-[25%] right-[20%] flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#94A3B8] shadow-sm ring-1 ring-[#E2E8F0]">
              <Trees size={18} />
            </div>

            {/* Main Location Pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="group relative flex flex-col items-center">
                {/* Soft Pulse */}
                <span className="absolute -top-4 h-20 w-20 animate-ping rounded-full bg-[#0CA6B7]/20" />
                <span className="absolute -top-2 h-16 w-16 animate-pulse rounded-full bg-[#0CA6B7]/10" />
                
                {/* Pin */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#0CA6B7] text-white shadow-lg ring-[6px] ring-white transition-transform duration-300 group-hover:-translate-y-1">
                  <MapPin size={26} />
                </div>
                
                {/* Pin Shadow */}
                <div className="mt-1 h-2 w-8 rounded-[100%] bg-[#0CA6B7]/20 blur-[2px]" />
                
                {/* Clean Tooltip */}
                <div className="absolute -bottom-12 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#111827] shadow-md ring-1 ring-[#E5EAF0]">
                  TRAKKO HQ
                  <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-[#E5EAF0] bg-white" />
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg border border-[#E5EAF0] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#536B89] backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0CA6B7] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0CA6B7]" />
              </span>
              Open Now
            </div>
          </div>

          {/* Right: Address & Actions Card */}
          <div className="relative flex flex-col justify-center border-t border-[#E5EAF0] bg-white p-6 sm:p-8 lg:w-[380px] lg:border-l lg:border-t-0">
            
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF9FA] text-[#0CA6B7]">
              <Building2 size={24} />
            </div>
            
            <h3 className="mt-5 text-xl font-bold text-[#111827]">
              TRAKKO Headquarters
            </h3>
            
            <p className="mt-2 text-sm leading-6 text-[#536B89]">
              123 Innovation Way, Tech City, <br />
              CA 90210, United States
            </p>

            <div className="my-6 h-px w-full bg-[#E5EAF0]" />

            <div className="flex flex-col gap-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(12,166,183,0.5)] transition hover:bg-[#0B93A2]"
              >
                <Navigation size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Get Directions
              </a>
              
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-5 py-3.5 text-sm font-semibold text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
              >
                <ExternalLink size={16} />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactMap;