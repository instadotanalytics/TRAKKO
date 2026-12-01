import {
  Layers,
  Users,
  ShieldCheck,
  TrendingUp,
  Settings,
  BarChart3,
} from "lucide-react";

const benefits = [
  {
    icon: Layers,
    title: "Centralized Platform",
    description:
      "Bring different workforce management activities together in one place.",
  },
  {
    icon: Users,
    title: "Better Team Organization",
    description:
      "Keep employee records and workforce responsibilities organized.",
  },
  {
    icon: ShieldCheck,
    title: "Structured HR Processes",
    description:
      "Maintain consistent records for important employee and HR activities.",
  },
  {
    icon: TrendingUp,
    title: "Workforce Visibility",
    description: "Get a clearer view of attendance and employee activities.",
  },
  {
    icon: Settings,
    title: "Flexible Management",
    description:
      "Support different workforce requirements across business operations.",
  },
  {
    icon: BarChart3,
    title: "Reporting Capabilities",
    description:
      "Use workforce reports to review employee and operational information.",
  },
];

const IndustriesBenefits = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Compact Editorial Header */}
          <div className="min-w-0 text-center lg:col-span-4 lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-[#F2FCFD] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Business Benefits
            </span>

            <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
              Make Workforce Management More Organized
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#536B89] sm:mt-4 sm:text-base sm:leading-7 lg:mx-0">
              Use a centralized platform to manage employee information, daily
              activities and workforce operations.
            </p>

            {/* Subtle Key Focus Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {["Centralized", "Consistent", "Visible"].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-[#F7FAFC] px-3 py-1.5 text-xs font-semibold text-[#111827]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Compact 2x3 Horizontal Cards */}
          <div className="min-w-0 lg:col-span-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="group relative flex min-w-0 items-start gap-3.5 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#F7FAFC] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0CA6B7]/55 hover:bg-white hover:shadow-[0_12px_26px_-12px_rgba(12,166,183,0.22)] sm:p-5"
                  >
                    {/* Left hover accent bar */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 scale-y-0 bg-[#0CA6B7] transition-transform duration-200 group-hover:scale-y-100"
                    />

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0CA6B7] shadow-2xs ring-1 ring-[#E5EAF0] transition-all duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white group-hover:ring-[#0CA6B7] sm:h-11 sm:w-11">
                      <Icon size={20} strokeWidth={2} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-base font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0CA6B7]">
                        {benefit.title}
                      </h3>

                      <p className="mt-1.5 break-words text-sm leading-6 text-[#536B89]">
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
    </section>
  );
};

export default IndustriesBenefits;