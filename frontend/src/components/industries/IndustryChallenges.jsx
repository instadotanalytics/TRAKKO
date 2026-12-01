import {
  Users,
  CalendarClock,
  MapPin,
  FileSpreadsheet,
} from "lucide-react";

const challenges = [
  {
    icon: Users,
    title: "Managing Large Teams",
    description:
      "Keeping employee information organized becomes difficult as teams grow.",
  },
  {
    icon: CalendarClock,
    title: "Attendance & Shifts",
    description:
      "Managing attendance, working hours and different employee shifts can be complex.",
  },
  {
    icon: MapPin,
    title: "Multiple Locations",
    description:
      "Coordinating employees across offices, branches and field locations requires visibility.",
  },
  {
    icon: FileSpreadsheet,
    title: "Scattered Information",
    description:
      "Using disconnected records for HR activities can make workforce management harder.",
  },
];

const IndustryChallenges = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Business Challenges
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Common Workforce Challenges Across Industries
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Different industries operate differently, but many face similar
            challenges when managing employees and daily workforce activities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((item) => (
            <div
              key={item.title}
              className="p-7 border border-[#E5EAF0] rounded-2xl hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <item.icon className="text-[#0CA6B7]" size={25} />
              </div>

              <h3 className="text-lg font-bold text-[#111827]">
                {item.title}
              </h3>

              <p className="text-[#536B89] mt-3 leading-7 text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryChallenges;