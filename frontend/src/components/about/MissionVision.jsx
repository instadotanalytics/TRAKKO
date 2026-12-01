import {
  Target,
  Eye,
  Rocket,
  HeartHandshake,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const values = [
  {
    icon: HeartHandshake,
    title: "People First",
    description:
      "We believe better workforce management starts with understanding employee and business needs.",
  },
  {
    icon: Lightbulb,
    title: "Simplicity",
    description:
      "We focus on making everyday HR activities easier to organize and manage.",
  },
  {
    icon: Rocket,
    title: "Continuous Improvement",
    description:
      "We aim to evolve our platform with changing workforce and business requirements.",
  },
];

const MissionVision = () => {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-custom">
        {/* Compact Split Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Our Purpose
            </span>

            <h2 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              Driven by a Clear Purpose,{" "}
              <span className="text-[#0CA6B7]">
                Focused on Better Workflows
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#536B89]">
            Our mission and vision guide how we approach workforce management
            and build solutions for modern businesses.
          </p>
        </div>

        {/* Mission & Vision Compact Bento Duo */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {/* Mission Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-[#CBEFF2] bg-[#F4FCFD] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0CA6B7]/10 sm:p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#0CA6B7]/10 transition-transform duration-500 group-hover:scale-125" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/20">
                      <Target size={22} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#0CA6B7]">
                      Our Mission
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-[#BCE9EC] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0CA6B7]">
                    Our commitment
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#111827] sm:text-2xl">
                  Simplifying Workforce Management
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-[#536B89]">
                  Our mission is to help businesses organize their workforce
                  operations through a centralized platform. We aim to simplify
                  employee management, attendance, payroll, leave, expenses and
                  everyday HR processes.
                </p>
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0CA6B7] to-[#088492] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0CA6B7]/20 sm:p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-[26px] border-white/10 transition-transform duration-500 group-hover:scale-110" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0CA6B7] shadow-md">
                      <Eye size={22} />
                    </div>
                    <span
                      className="text-xs font-bold uppercase tracking-widest text-white/90"
                      style={{ color: "rgba(255, 255, 255, 0.9)" }}
                    >
                      Our Vision
                    </span>
                  </div>

                  <span
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white"
                    style={{ color: "#FFFFFF" }}
                  >
                    Our direction
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold sm:text-2xl">
                  <span className="text-white" style={{ color: "#FFFFFF" }}>
                    A More Connected Workforce
                  </span>
                </h3>

                <p
                  className="mt-2.5 text-sm leading-6 text-white/90"
                  style={{ color: "rgba(255, 255, 255, 0.9)" }}
                >
                  Our vision is to make workforce management more organized,
                  accessible and efficient for businesses. We aspire to support
                  organizations with practical technology that connects people,
                  processes and everyday business activities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Core Values Strip */}
        <div className="mt-6 rounded-2xl border border-[#E5EAF0] bg-[#F7FAFC] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E5EAF0] pb-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-lg font-bold text-[#111827] sm:text-xl">
                Values That Guide Us
              </h3>
              <p className="mt-0.5 text-xs leading-5 text-[#536B89] sm:text-sm">
                The principles behind our approach to building workforce
                management solutions.
              </p>
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
              3 Core Principles
            </span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group flex items-start gap-3.5 rounded-xl border border-[#E5EAF0] bg-white p-4 transition-all duration-200 hover:border-[#BCE9EC] hover:shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7] transition-colors group-hover:bg-[#0CA6B7] group-hover:text-white">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#0CA6B7]">
                        0{index + 1}
                      </span>
                      <h4 className="text-sm font-bold text-[#111827]">
                        {value.title}
                      </h4>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-[#536B89]">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;