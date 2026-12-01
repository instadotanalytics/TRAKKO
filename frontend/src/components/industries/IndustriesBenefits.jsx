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
    description:
      "Get a clearer view of attendance and employee activities.",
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
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Business Benefits
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Make Workforce Management More Organized
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Use a centralized platform to manage employee information, daily
            activities and workforce operations.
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

export default IndustriesBenefits;