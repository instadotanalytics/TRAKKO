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
    description:
      "Maintain employee details and assigned responsibilities.",
  },
  {
    icon: Clock,
    title: "Working Hours",
    description:
      "Track employee attendance, working hours and overtime.",
  },
  {
    icon: ClipboardCheck,
    title: "Work Activities",
    description:
      "Organize employee activity records and timesheets.",
  },
  {
    icon: BarChart3,
    title: "Reports",
    description:
      "Review workforce information through structured reports.",
  },
];

const LogisticsSolutions = () => {
  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Logistics Workforce
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Keep Your Logistics Workforce Organized
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Coordinate employees, manage working hours and organize field
            workforce activities with a centralized platform.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-[#E5EAF0] rounded-2xl p-7 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-5">
                <feature.icon className="text-[#0CA6B7]" size={25} />
              </div>

              <h3 className="text-xl font-bold text-[#111827]">
                {feature.title}
              </h3>

              <p className="text-[#536B89] mt-3 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogisticsSolutions;