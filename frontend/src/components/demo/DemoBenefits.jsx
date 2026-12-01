import {
  Users,
  CalendarCheck,
  Wallet,
  MapPin,
  BarChart3,
  MessageSquare,
} from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Employee Management",
    description:
      "Explore how to organize employee profiles and workforce information.",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Management",
    description:
      "Understand attendance, shifts and working-hour management.",
  },
  {
    icon: Wallet,
    title: "Payroll Management",
    description:
      "Explore salary management and salary slip capabilities.",
  },
  {
    icon: MapPin,
    title: "Workforce Tracking",
    description:
      "Learn about supported location and field workforce features.",
  },
  {
    icon: BarChart3,
    title: "Reports & Timesheets",
    description:
      "Discover workforce reports and employee timesheet capabilities.",
  },
  {
    icon: MessageSquare,
    title: "Business Discussion",
    description:
      "Discuss your workforce requirements with the TRAKKO team.",
  },
];

const DemoBenefits = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            What You Can Explore
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Get a Closer Look at TRAKKO
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Explore the platform's workforce management capabilities and
            understand how they relate to your business requirements.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="border border-[#E5EAF0] rounded-2xl p-7 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <benefit.icon className="text-[#0CA6B7]" size={25} />
              </div>

              <h3 className="text-xl font-bold text-[#111827]">
                {benefit.title}
              </h3>

              <p className="text-[#536B89] mt-3 leading-7">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DemoBenefits;