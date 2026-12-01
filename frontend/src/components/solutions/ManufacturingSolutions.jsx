import {
  Factory,
  Users,
  Clock,
  CalendarCheck,
  ClipboardList,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "Workforce Organization",
    description:
      "Organize employees across manufacturing units and departments.",
  },
  {
    icon: Users,
    title: "Employee Records",
    description:
      "Maintain employee profiles and workforce information.",
  },
  {
    icon: Clock,
    title: "Shift Management",
    description:
      "Manage employee shifts, working hours and overtime.",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Management",
    description:
      "Keep attendance records organized for different teams.",
  },
  {
    icon: ClipboardList,
    title: "Daily Timesheets",
    description:
      "Track daily, weekly and monthly employee timesheets.",
  },
  {
    icon: BarChart3,
    title: "Workforce Reporting",
    description:
      "Review employee attendance and working information.",
  },
];

const ManufacturingSolutions = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-[#0CA6B7] font-semibold">
              Manufacturing Workforce
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
              Organize Your Manufacturing Workforce
            </h2>

            <p className="text-[#536B89] leading-8 mt-5">
              Keep employee records, shift schedules, attendance and working
              hours organized to support your manufacturing workforce.
            </p>

            <div className="mt-7 space-y-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-cyan-50 flex items-center justify-center">
                    <feature.icon className="text-[#0CA6B7]" size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#111827]">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#536B89] mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F7FAFC] rounded-3xl border border-[#E5EAF0] p-8 md:p-10">
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <Factory size={40} className="text-[#0CA6B7]" />

              <h3 className="text-2xl font-bold text-[#111827] mt-5">
                Manufacturing Team
              </h3>

              <p className="text-[#536B89] mt-3 leading-7">
                A centralized view of workforce activities, employee shifts
                and attendance records.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-7">
                {["Shifts", "Attendance", "Timesheets", "Reports"].map(
                  (item) => (
                    <div
                      key={item}
                      className="bg-cyan-50 rounded-xl p-4 text-center text-[#0CA6B7] font-semibold"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>

            <p className="text-xs text-[#536B89] mt-4">
              Illustrative interface preview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingSolutions;