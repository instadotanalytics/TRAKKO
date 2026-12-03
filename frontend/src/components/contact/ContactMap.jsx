import { MapPin, Navigation, ExternalLink, Building2, Landmark, Trees } from "lucide-react";

const ContactMap = () => {
  return (
    /* Section background is plain white, reduced padding */
    <section className="bg-white py-6 sm:py-10">
      <div className="container-custom max-w-6xl">
        
        {/* Very Compact Header */}
        <div className="mb-5 text-center sm:mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7] shadow-sm">
            <MapPin size={13} />
            Find Us
          </span>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
            Our Location
          </h2>
        </div>

        {/* Main Container - Compact Height */}
        <div className="relative mx-auto flex max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.06)] sm:rounded-3xl lg:flex-row">
          
          {/* LEFT: Darker Theme Map Area */}
          <div className="relative h-[200px] w-full overflow-hidden bg-[#E0F2F1] sm:h-[260px] lg:h-[340px] lg:w-3/5">
            
            {/* Map Grid Lines (Darker to match map theme) */}
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #B2DFDB 1px, transparent 1px),
                  linear-gradient(to bottom, #B2DFDB 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
                opacity: 0.5
              }}
            />

            {/* Curved Paths (Roads) */}
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              {/* Main Road */}
              <path d="M -50 120 Q 200 150, 400 50 T 800 150" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
              <path d="M -50 120 Q 200 150, 400 50 T 800 150" fill="none" stroke="#4DB6AC" strokeWidth="2" strokeLinecap="round" />
              
              {/* Secondary Road */}
              <path d="M 300 -50 Q 350 200, 200 450" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
              <path d="M 300 -50 Q 350 200, 200 450" fill="none" stroke="#4DB6AC" strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            {/* Landmarks */}
            <div className="absolute left-[15%] top-[20%] flex h-8 w-8 items-center justify-center rounded-lg bg-white/80 text-[#4DB6AC] shadow-sm backdrop-blur-sm sm:h-10 sm:w-10">
              <Landmark size={16} />
            </div>
            <div className="absolute bottom-[30%] right-[20%] flex h-8 w-8 items-center justify-center rounded-lg bg-white/80 text-[#4DB6AC] shadow-sm backdrop-blur-sm sm:h-10 sm:w-10">
              <Trees size={16} />
            </div>

            {/* Status Badge */}
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-lg border border-white/50 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#536B89] shadow-sm backdrop-blur-md sm:text-xs">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
              Open Now
            </div>

            {/* Map Pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-[40%]">
              <div className="group relative flex flex-col items-center">
                <span className="absolute -top-3 h-16 w-16 animate-ping rounded-full bg-[#0CA6B7]/20 lg:h-20 lg:w-20" />
                <span className="absolute -top-1.5 h-12 w-12 animate-pulse rounded-full bg-[#0CA6B7]/10 lg:h-16 lg:w-16" />
                
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0CA6B7] text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:-translate-y-1 lg:h-14 lg:w-14 lg:ring-[6px]">
                  <MapPin size={20} className="lg:size-[26px]" />
                </div>
                
                <div className="absolute -bottom-10 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-[10px] font-bold text-[#111827] shadow-md ring-1 ring-[#E5EAF0] lg:-bottom-12 lg:px-4 lg:py-2 lg:text-xs">
                  TRAKKO HQ
                  <div className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 border-l border-t border-[#E5EAF0] bg-white lg:h-2 lg:w-2" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Address & Actions Card */}
          <div className="relative flex flex-col justify-center border-t border-[#E5EAF0] bg-white p-5 sm:p-6 lg:w-2/5 lg:border-l lg:border-t-0 lg:p-7">
            
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7] sm:h-11 sm:w-11 sm:rounded-2xl">
                <Building2 size={20} className="sm:size-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#111827] sm:text-lg">
                  TRAKKO Headquarters
                </h3>
                <p className="text-[11px] font-medium text-[#8493A7] sm:text-xs">
                  Official Workspace
                </p>
              </div>
            </div>
            
            <p className="mt-3 text-xs font-medium leading-6 text-[#536B89] sm:text-sm">
              123 Innovation Way, Tech City, <br />
              CA 90210, United States
            </p>

            <div className="my-4 h-px w-full bg-[#E5EAF0]" />

            <div className="flex flex-col gap-2.5">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0B93A2] sm:py-3 sm:text-sm"
              >
                <Navigation size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Get Directions
              </a>
              
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5EAF0] bg-white px-4 py-2.5 text-xs font-bold text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7] sm:py-3 sm:text-sm"
              >
                <ExternalLink size={15} />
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