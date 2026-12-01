import {
  Users,
  Target,
  Lightbulb,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const highlights = [
  {
    icon: Users,
    title: "People-Centric Approach",
    description:
      "We believe employees are an important part of every organization's growth. TRAKKO brings employee-related activities into one organized platform.",
  },
  {
    icon: Target,
    title: "Simplified Operations",
    description:
      "Our platform brings HR processes, attendance, payroll and workforce activities together to simplify everyday management.",
  },
  {
    icon: Lightbulb,
    title: "Practical Technology",
    description:
      "We focus on useful workforce management tools that help businesses organize information and manage daily responsibilities.",
  },
];

const WhoWeAre = () => {
  return (
    <section className="bg-[#F7FAFC] py-14 lg:py-20">
      <div className="container-custom">
        {/* Top Asymmetric Split: Heading Left + Editorial Story Card Right */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.15fr] lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <Building2 size={14} />
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-[42px]">
              Making Workforce{" "}
              <span className="text-[#0CA6B7]">Management Simpler</span> for
              Businesses
            </h2>

            <p className="mt-3.5 text-sm leading-6 text-[#536B89] sm:text-base">
              Creating a more organized way for businesses to manage people,
              processes and workforce activities.
            </p>

            <a
              href="/features"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B]"
            >
              Explore Our Platform
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Right Editorial Narrative Card */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-sm sm:p-7">
            <span className="absolute inset-y-0 left-0 w-1 bg-[#0CA6B7]" />

            <div className="flex items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                  <Building2 size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                    Introducing
                  </p>
                  <h3 className="text-lg font-extrabold text-[#111827]">
                    TRAKKO
                  </h3>
                </div>
              </div>

              <span className="rounded-full border border-[#CBEFF2] bg-[#F0FBFC] px-3 py-1 text-[11px] font-semibold text-[#0CA6B7]">
                What Drives Us
              </span>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-6 text-[#536B89]">
              <p>
                TRAKKO is a workforce management platform designed to help
                businesses organize their employee information and everyday HR
                operations.
              </p>
              <p>
                From managing employee records and attendance to payroll, leave,
                expenses, timesheets and field workforce activities, TRAKKO
                brings essential tools together in one centralized system.
              </p>
              <p>
                Our focus is to make workforce-related processes easier to
                organize, access and manage as business requirements evolve.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Tier: 3-Column Architectural Driver Matrix */}
        <div className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#E5EAF0] md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#F8FEFF]"
              >
                {/* Hover Top Accent Line */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#0CA6B7] transition-transform duration-300 group-hover:scale-x-100" />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7] transition-colors duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <span className="font-mono text-xs font-bold text-[#94A3B8]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#111827] transition-colors group-hover:text-[#098C9B]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-6 text-[#536B89]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Statement Banner */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0CA6B7] to-[#098C9B] px-6 py-4 sm:flex-row sm:items-center">
          <p
            className="text-sm font-semibold leading-6 text-white"
            style={{ color: "#FFFFFF" }}
          >
            Bringing people, processes and workforce management together through
            one platform.
          </p>

          <span
            className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white"
            style={{ color: "#FFFFFF" }}
          >
            One Centralized System
          </span>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;