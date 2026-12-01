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
    description:
      "Organize employee attendance and working-day records.",
  },
  {
    icon: Wallet,
    title: "Payroll Management",
    description:
      "Manage salary-related information and salary slips.",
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
    description:
      "Maintain daily, weekly and monthly employee timesheets.",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description:
      "Review workforce information through organized reports.",
  },
  {
    icon: FileText,
    title: "Leave Management",
    description:
      "Manage employee leave requests and related information.",
  },
  {
    icon: Receipt,
    title: "Expense Management",
    description:
      "Organize employee expenses and related records.",
  },
];

const IndustryFeatures = () => {
  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Platform Capabilities
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Everything Your Workforce Needs in One Platform
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Bring essential workforce management activities together with
            TRAKKO's centralized HRMS capabilities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-[#E5EAF0] rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-5">
                <feature.icon className="text-[#0CA6B7]" size={25} />
              </div>

              <h3 className="font-bold text-[#111827] text-lg">
                {feature.title}
              </h3>

              <p className="text-sm text-[#536B89] mt-3 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryFeatures;