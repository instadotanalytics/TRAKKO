import {
  Store,
  Users,
  CalendarDays,
  Clock,
  BarChart3,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: Store,
    title: "Store Workforce",
    description:
      "Manage employees working at different retail stores and locations.",
  },
  {
    icon: Users,
    title: "Staff Management",
    description: "Maintain employee details, roles and responsibilities.",
  },
  {
    icon: CalendarDays,
    title: "Shift Scheduling",
    description: "Organize employee shifts and working schedules.",
  },
  {
    icon: Clock,
    title: "Attendance Tracking",
    description: "Manage attendance and working hours across store locations.",
  },
  {
    icon: BarChart3,
    title: "Workforce Reports",
    description: "Review attendance and workforce information through reports.",
  },
  {
    icon: MapPin,
    title: "Location Management",
    description: "Keep track of employees across multiple business locations.",
  },
];

const RetailSolutions = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-[#F7FAFC]">
      <div className="container-custom">
        {/* Centered Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-white px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
            Retail Workforce
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
            Simplify Workforce Management Across Retail Stores
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#536B89] sm:mt-4 sm:text-base sm:leading-7">
            Coordinate store teams, manage employee shifts and maintain
            workforce visibility across multiple retail locations.
          </p>
        </div>

        {/* 2-col on Mobile, 3-col on Desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-4 transition-all duration-300 active:scale-[0.99] active:border-[#0CA6B7] sm:p-5 sm:hover:-translate-y-1 sm:hover:border-[#0CA6B7]/60 sm:hover:bg-gradient-to-b sm:hover:from-white sm:hover:to-[#F2FCFD] sm:hover:shadow-[0_14px_28px_-12px_rgba(12,166,183,0.24)]"
            >
              {/* Subtle Top-Right Status Dot */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 h-2 w-2 rounded-full bg-[#E5EAF0] transition-colors duration-300 group-hover:bg-[#0CA6B7] sm:top-5 sm:right-5"
              />

              <div className="min-w-0 w-full">
                {/* Stacked in 2-col Mobile, Inline on Desktop */}
                <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5 sm:pr-5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-50 to-[#0CA6B7]/15 text-[#0CA6B7] ring-1 ring-[#0CA6B7]/20 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105 group-hover:from-[#0CA6B7] group-hover:to-[#0891A0] group-hover:text-white group-hover:ring-[#0CA6B7] sm:h-11 sm:w-11">
                    <feature.icon
                      size={18}
                      strokeWidth={2}
                      className="sm:h-[21px] sm:w-[21px]"
                    />
                  </div>

                  <h3 className="w-full min-w-0 break-words text-sm font-bold leading-snug text-[#111827] transition-colors duration-300 group-hover:text-[#0CA6B7] sm:text-lg">
                    {feature.title}
                  </h3>
                </div>

                {/* Dashed Ticket Divider */}
                <div className="my-2.5 border-t border-dashed border-[#E5EAF0] transition-colors duration-300 group-hover:border-[#0CA6B7]/30 sm:my-3" />

                <p className="break-words text-xs leading-5 text-[#536B89] sm:text-sm sm:leading-6">
                  {feature.description}
                </p>
              </div>

              {/* Sliding Bottom Accent Line */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0CA6B7] via-cyan-400 to-[#0CA6B7] transition-transform duration-300 group-hover:scale-x-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RetailSolutions;