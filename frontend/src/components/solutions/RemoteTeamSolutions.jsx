import {
  Laptop,
  Users,
  Clock,
  CalendarCheck,
  FileText,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Laptop,
    title: "Remote Employee Management",
    description:
      "Maintain employee information for teams working remotely.",
  },
  {
    icon: Users,
    title: "Team Management",
    description:
      "Organize employee details and team responsibilities.",
  },
  {
    icon: Clock,
    title: "Timesheet Tracking",
    description:
      "Maintain daily, weekly and monthly timesheet records.",
  },
  {
    icon: CalendarCheck,
    title: "Leave Management",
    description:
      "Manage employee leave requests and related records.",
  },
  {
    icon: FileText,
    title: "Employee Requests",
    description:
      "Organize employee requests and HR-related communication.",
  },
  {
    icon: BarChart3,
    title: "Activity Reports",
    description:
      "Review workforce activities and reports in one place.",
  },
];

const RemoteTeamSolutions = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-14 items-center">
        <div className="bg-[#F7FAFC] border border-[#E5EAF0] rounded-3xl p-8 md:p-10">
          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <Laptop className="text-[#0CA6B7]" size={40} />

            <h3 className="text-2xl font-bold text-[#111827] mt-5">
              Remote Team Workspace
            </h3>

            <p className="text-[#536B89] mt-3 leading-7">
              Keep employee information, timesheets, leave requests and team
              activities organized.
            </p>

            <div className="space-y-3 mt-7">
              {["Employee Information", "Timesheets", "Leave Requests", "Reports"].map(
                (item) => (
                  <div
                    key={item}
                    className="p-4 bg-cyan-50 rounded-xl text-[#0CA6B7] font-semibold"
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

        <div>
          <span className="text-[#0CA6B7] font-semibold">
            Remote Workforce
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Manage Remote Teams From One Place
          </h2>

          <p className="text-[#536B89] leading-8 mt-5">
            Keep your remote workforce connected with centralized employee
            management, timesheets, leave requests and workforce reports.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-8">
            {features.map((feature) => (
              <div key={feature.title}>
                <feature.icon className="text-[#0CA6B7] mb-3" size={25} />

                <h3 className="font-bold text-[#111827]">
                  {feature.title}
                </h3>

                <p className="text-sm text-[#536B89] mt-2 leading-6">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RemoteTeamSolutions;