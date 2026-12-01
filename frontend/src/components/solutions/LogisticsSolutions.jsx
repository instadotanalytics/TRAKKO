import {
  Truck,
  MapPin,
  Users,
  Clock,
  ClipboardCheck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Field Workforce",
    description:
      "Manage employees working across delivery and logistics operations.",
  },
  {
    icon: MapPin,
    title: "Location Visibility",
    description:
      "Use supported location features to improve workforce visibility.",
  },
  {
    icon: Users,
    title: "Employee Management",
    description: "Maintain employee details and assigned responsibilities.",
  },
  {
    icon: Clock,
    title: "Working Hours",
    description: "Track employee attendance, working hours and overtime.",
  },
  {
    icon: ClipboardCheck,
    title: "Work Activities",
    description: "Organize employee activity records and timesheets.",
  },
  {
    icon: BarChart3,
    title: "Reports",
    description: "Review workforce information through structured reports.",
  },
];

const LogisticsSolutions = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-[#F7FAFC]">
      <div className="container-custom">
        {/* Compact Split Header on Desktop, Centered on Mobile */}
        <div className="mb-7 grid grid-cols-1 items-end gap-3 text-center lg:mb-8 lg:grid-cols-12 lg:gap-8 lg:text-left">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-white px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Logistics Workforce
            </span>

            <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
              Keep Your Logistics Workforce Organized
            </h2>
          </div>

          <p className="mx-auto max-w-xl text-sm leading-6 text-[#536B89] lg:col-span-5 lg:mx-0 lg:max-w-none">
            Coordinate employees, manage working hours and organize field
            workforce activities with a centralized platform.
          </p>
        </div>

        {/* Compact 2-col (Mobile) -> 3-col (Desktop) Route-Tail Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative flex min-w-0 flex-col items-start gap-3 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0CA6B7]/60 hover:bg-gradient-to-br hover:from-white hover:to-[#F2FCFD] hover:shadow-[0_12px_26px_-12px_rgba(12,166,183,0.24)] sm:flex-row sm:items-stretch sm:gap-3.5 sm:p-4"
              >
                {/* Route Node + Dashed Connector (Horizontal on Mobile, Vertical on Desktop) */}
                <div className="flex w-full items-center gap-2 sm:w-auto sm:flex-col sm:items-center sm:gap-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-[#0CA6B7] ring-4 ring-cyan-50/70 transition-all duration-300 group-hover:bg-[#0CA6B7] group-hover:text-white group-hover:ring-[#0CA6B7]/15 sm:h-10 sm:w-10">
                    <Icon
                      size={17}
                      strokeWidth={2}
                      className="sm:h-[18px] sm:w-[18px]"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="h-px flex-1 border-t-2 border-dashed border-[#E5EAF0] transition-colors duration-300 group-hover:border-[#0CA6B7]/45 sm:mt-2 sm:h-auto sm:w-px sm:flex-1 sm:border-t-0 sm:border-l-2"
                  />

                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#DCE5ED] transition-colors duration-300 group-hover:bg-[#0CA6B7] sm:mt-1.5 sm:h-1.5 sm:w-1.5" />
                </div>

                {/* Title & Description */}
                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-[13px] font-bold leading-snug text-[#111827] transition-colors duration-300 group-hover:text-[#0CA6B7] sm:text-[15px]">
                    {feature.title}
                  </h3>

                  <p className="mt-1 break-words text-[11px] leading-4 text-[#536B89] sm:mt-1.5 sm:text-xs sm:leading-5">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LogisticsSolutions;