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
    description:
      "Maintain employee details, roles and responsibilities.",
  },
  {
    icon: CalendarDays,
    title: "Shift Scheduling",
    description:
      "Organize employee shifts and working schedules.",
  },
  {
    icon: Clock,
    title: "Attendance Tracking",
    description:
      "Manage attendance and working hours across store locations.",
  },
  {
    icon: BarChart3,
    title: "Workforce Reports",
    description:
      "Review attendance and workforce information through reports.",
  },
  {
    icon: MapPin,
    title: "Location Management",
    description:
      "Keep track of employees across multiple business locations.",
  },
];

const RetailSolutions = () => {
  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Retail Workforce
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Simplify Workforce Management Across Retail Stores
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Coordinate store teams, manage employee shifts and maintain
            workforce visibility across multiple retail locations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-7 rounded-2xl border border-[#E5EAF0] hover:shadow-lg transition"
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

export default RetailSolutions;