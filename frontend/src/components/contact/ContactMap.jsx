import { MapPin, Navigation, ExternalLink, Building2, Landmark, Trees } from "lucide-react";

const ContactMap = () => {
  return (
    /* Section background with a premium ambient effect */
    <section className="relative overflow-hidden bg-[#F8FAFC] py-10 sm:py-14">
      
      {/* --- Background Design Elements --- */}
      {/* 1. Subtle Dot Pattern */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `radial-gradient(#CBD5E1 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />
      
      {/* 2. Ambient Glowing Orbs */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#0CA6B7]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#1688B5]/10 blur-[100px]" />

      <div className="container-custom relative z-10 max-w-6xl">
        
        {/* Compact Header */}
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7] shadow-sm">
            <MapPin size={14} />
            Find Us
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
            Our Location
          </h2>
        </div>

        {/* Main Container */}
        <div className="relative mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl shadow-slate-200/60 backdrop-blur-sm lg:flex-row">
          
          {/* LEFT: Custom Illustrated Map Area */}
          <div className="relative h-[240px] w-full overflow-hidden bg-[#F0F7F7] sm:h-[300px] lg:h-[380px] lg:w-3/5">
            
            {/* Soft Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#EAF9FA] to-[#F4F8FA]" />

            {/* Water Body / Lake */}
            <svg className="absolute bottom-0 right-0 h-[70%] w-[60%] text-[#D6ECEF]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M45.7,-51.3C59.1,-36.4,69.9,-20.2,70.7,-3.3C71.5,13.7,62.4,31.4,49.3,45.1C36.2,58.8,19,68.5,1.1,67.2C-16.9,65.9,-33.8,53.7,-46.1,38.5C-58.4,23.3,-66,5.1,-63.4,-11.5C-60.8,-28.1,-48,-43.1,-32.4,-57C-16.8,-70.9,1.6,-83.6,18.7,-81.3C35.8,-79,55.2,-66.2,45.7,-51.3Z" transform="translate(100 100)" />
            </svg>

            {/* Park / Green Area */}
            <svg className="absolute -left-10 top-0 h-[50%] w-[50%] text-[#E4F4EB]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M38.1,-65.2C49.6,-58.3,59.1,-47.7,65.7,-35.2C72.3,-22.7,76,-8.3,74.7,5.9C73.4,20.1,67.1,34.1,57.1,45.2C47.1,56.3,33.4,64.5,18.3,69.1C3.2,73.7,-13.3,74.7,-28.3,69.8C-43.3,64.9,-56.8,54.1,-64.1,40.3C-71.4,26.5,-72.5,9.7,-69.8,-6.2C-67.1,-22.1,-60.6,-37.1,-49.7,-44.2C-38.8,-51.3,-23.5,-50.5,-10,-53.2C3.5,-55.9,17,-60.5,26.5,-62.1C36,-63.7,41.5,-62.3,38.1,-65.2Z" transform="translate(100 100)" />
            </svg>

            {/* Grid Lines (Subtle) */}
            <div 
              className="absolute inset-0 opacity-[0.4]"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #D1E6E8 1px, transparent 1px),
                  linear-gradient(to bottom, #D1E6E8 1px, transparent 1px)
                `,
                backgroundSize: '30px 30px',
              }}
            />

            {/* Stylized Road Network */}
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <path d="M -50 150 Q 200 200, 450 60 T 900 120" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
              <path d="M -50 150 Q 200 200, 450 60 T 900 120" fill="none" stroke="#B2DFDB" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
              <path d="M 150 -50 Q 200 150, 100 400" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
              <path d="M 400 -50 Q 350 180, 500 400" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
            </svg>

            {/* Building Blocks (Abstract) */}
            <div className="absolute left-[10%] top-[40%] h-12 w-16 rounded-md border border-[#D6ECEF] bg-white/50" />
            <div className="absolute left-[35%] top-[15%] h-16 w-12 rounded-md border border-[#D6ECEF] bg-white/50" />
            <div className="absolute bottom-[10%] right-[25%] h-14 w-20 rounded-md border border-[#D6ECEF] bg-white/50" />

            {/* Landmarks */}
            <div className="absolute left-[12%] top-[25%] flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#0CA6B7] shadow-sm backdrop-blur-sm sm:h-11 sm:w-11">
              <Landmark size={18} />
            </div>
            <div className="absolute bottom-[25%] right-[15%] flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#10B981] shadow-sm backdrop-blur-sm sm:h-11 sm:w-11">
              <Trees size={18} />
            </div>

            {/* Status Badge */}
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-lg border border-white/50 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#536B89] shadow-sm backdrop-blur-md sm:text-xs">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
              Open Now
            </div>

            {/* Central Map Pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-[45%]">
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
          <div className="relative flex flex-col justify-center border-t border-[#E5EAF0] bg-white p-6 lg:w-2/5 lg:border-l lg:border-t-0 lg:p-8">
            
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF9FA] text-[#0CA6B7]">
                <Building2 size={22} />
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
            
            <p className="mt-4 text-sm font-medium leading-6 text-[#536B89]">
              123 Innovation Way, Tech City, <br />
              CA 90210, United States
            </p>

            <div className="my-5 h-px w-full bg-[#E5EAF0]" />

            <div className="flex flex-col gap-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:bg-[#0B93A2]"
              >
                <Navigation size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Get Directions
              </a>
              
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm font-bold text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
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