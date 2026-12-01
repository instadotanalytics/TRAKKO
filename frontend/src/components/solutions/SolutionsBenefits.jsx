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
    description:
      "Get a clearer view of workforce activities and attendance.",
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
    description:
      "Access workforce reports to support business decisions.",
  },
];

const SolutionsBenefits = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Why TRAKKO
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            One Platform. Multiple Workforce Needs.
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Simplify workforce operations with connected tools for employee
            management, attendance, payroll and reporting.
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

export default SolutionsBenefits;