import {
  Users,
  CalendarCheck,
  Wallet,
  MapPin,
  Clock,
  BarChart3,
  FileText,
  Receipt,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Employee Management",
    description:
      "Maintain employee profiles, documents and workforce information.",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Management",
    description: "Organize employee attendance and working-day records.",
  },
  {
    icon: Wallet,
    title: "Payroll Management",
    description: "Manage salary-related information and salary slips.",
  },
  {
    icon: MapPin,
    title: "Location Management",
    description:
      "Support workforce management across different business locations.",
  },
  {
    icon: Clock,
    title: "Timesheet Management",
    description: "Maintain daily, weekly and monthly employee timesheets.",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description: "Review workforce information through organized reports.",
  },
  {
    icon: FileText,
    title: "Leave Management",
    description: "Manage employee leave requests and related information.",
  },
  {
    icon: Receipt,
    title: "Expense Management",
    description: "Organize employee expenses and related records.",
  },
];

const IndustryFeatures = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-[#F7FAFC]">
      <div className="container-custom">
        {/* Simple Compact Header */}
        <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-white px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
            Platform Capabilities
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
            Everything Your Workforce Needs in One Platform
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#536B89] sm:text-base sm:leading-7">
            Bring essential workforce management activities together with
            TRAKKO&apos;s centralized HRMS capabilities.
          </p>
        </div>

        {/* Unified 4x2 Hairline Sheet (Horizontal Rows on Mobile, 4-Col Grid on Desktop) */}
        <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#E5EAF0] shadow-xs sm:rounded-3xl">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group relative flex min-w-0 flex-row items-start gap-3.5 bg-white p-4 transition-all duration-200 hover:bg-gradient-to-br hover:from-white hover:to-[#F2FCFD] sm:flex-col sm:gap-0 sm:p-5"
                >
                  {/* Top Sliding Accent Line (Desktop) */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0CA6B7] via-cyan-400 to-[#0CA6B7] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-[#0CA6B7] ring-1 ring-[#0CA6B7]/15 transition-all duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white group-hover:ring-[#0CA6B7] sm:mb-3.5">
                    <Icon size={20} strokeWidth={2} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-[15px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0CA6B7] sm:text-base">
                      {feature.title}
                    </h3>

                    <p className="mt-1 break-words text-sm leading-6 text-[#536B89] sm:mt-1.5 sm:text-xs sm:leading-5">
                      {feature.description}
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

export default IndustryFeatures;