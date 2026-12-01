import {
  Layers,
  ShieldCheck,
  TrendingUp,
  Settings,
  Users,
  BarChart3,
} from "lucide-react";

const benefits = [
  {
    icon: Layers,
    title: "Centralized Management",
    description:
      "Manage workforce information and HR activities through one platform.",
  },
  {
    icon: ShieldCheck,
    title: "Organized Employee Records",
    description:
      "Keep employee details and important workforce information organized.",
  },
  {
    icon: TrendingUp,
    title: "Better Visibility",
    description: "Get a clearer view of workforce activities and attendance.",
  },
  {
    icon: Settings,
    title: "Flexible Workflows",
    description:
      "Support different workforce requirements across business operations.",
  },
  {
    icon: Users,
    title: "Team Coordination",
    description:
      "Bring office, remote and field employees into a common system.",
  },
  {
    icon: BarChart3,
    title: "Useful Reports",
    description: "Access workforce reports to support business decisions.",
  },
];

const corePillars = [
  "Employee Management",
  "Attendance",
  "Payroll",
  "Reporting",
];

const SolutionsBenefits = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Compact Anchor Header + Core Pillars */}
          <div className="min-w-0 text-center lg:col-span-5 lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-[#F2FCFD] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Why TRAKKO
            </span>

            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
              One Platform. Multiple Workforce Needs.
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#536B89] sm:text-base sm:leading-7 lg:mx-0">
              Simplify workforce operations with connected tools for employee
              management, attendance, payroll and reporting.
            </p>

            {/* Connected Capability Chips */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {corePillars.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-[#F7FAFC] px-3 py-1.5 text-xs font-semibold text-[#111827]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Compact Tray with Horizontal Icon-Left Cards */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-3xl border border-[#E5EAF0] bg-[#F7FAFC] p-2.5 sm:p-3.5">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <div
                      key={benefit.title}
                      className="group relative flex min-w-0 flex-col items-start gap-2.5 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0CA6B7]/50 hover:bg-gradient-to-br hover:from-white hover:to-[#F2FCFD] hover:shadow-md sm:flex-row sm:gap-3 sm:p-4"
                    >
                      {/* Subtle left accent bar on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 scale-y-0 bg-[#0CA6B7] transition-transform duration-200 group-hover:scale-y-100"
                      />

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-[#0CA6B7] ring-1 ring-[#0CA6B7]/15 transition-all duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white group-hover:ring-[#0CA6B7]">
                        <Icon size={18} strokeWidth={2} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-[13px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0CA6B7] sm:text-sm">
                          {benefit.title}
                        </h3>

                        <p className="mt-1 break-words text-[11px] leading-4 text-[#536B89] sm:text-xs sm:leading-5">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsBenefits;