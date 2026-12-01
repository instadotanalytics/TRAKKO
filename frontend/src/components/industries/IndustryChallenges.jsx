import {
  Users,
  CalendarClock,
  MapPin,
  FileSpreadsheet,
  CheckCircle2,
} from "lucide-react";

const challenges = [
  {
    icon: Users,
    tag: "Team Scale",
    title: "Managing Large Teams",
    description:
      "Keeping employee information organized becomes difficult as teams grow.",
    solution: "Centralized directory",
    spineBg: "bg-rose-50/80",
    spineText: "text-rose-500",
  },
  {
    icon: CalendarClock,
    tag: "Scheduling",
    title: "Attendance & Shifts",
    description:
      "Managing attendance, working hours and different employee shifts can be complex.",
    solution: "Unified shift sync",
    spineBg: "bg-amber-50/80",
    spineText: "text-amber-600",
  },
  {
    icon: MapPin,
    tag: "Visibility",
    title: "Multiple Locations",
    description:
      "Coordinating employees across offices, branches and field locations requires visibility.",
    solution: "Multi-site view",
    spineBg: "bg-sky-50/80",
    spineText: "text-[#1688B5]",
  },
  {
    icon: FileSpreadsheet,
    tag: "Data Silos",
    title: "Scattered Information",
    description:
      "Using disconnected records for HR activities can make workforce management harder.",
    solution: "Single HR hub",
    spineBg: "bg-emerald-50/80",
    spineText: "text-emerald-600",
  },
];

const IndustryChallenges = () => {
  return (
    <section className="section-padding overflow-x-hidden bg-white">
      <div className="container-custom">
        {/* Centered Header with Readable Mobile Typography */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-[#F2FCFD] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
            Business Challenges
          </span>

          <h2 className="mt-3 text-2xl font-bold leading-snug text-[#111827] sm:text-3xl md:text-4xl">
            Common Workforce Challenges Across Industries
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#536B89] sm:mt-4 sm:text-base sm:leading-7">
            Different industries operate differently, but many face similar
            challenges when managing employees and daily workforce activities.
          </p>
        </div>

        {/* Fresh 1-col Mobile / 2x2 Desktop Split-Spine Cards */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-5">
          {challenges.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex min-w-0 items-stretch overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0CA6B7]/60 hover:shadow-[0_14px_28px_-14px_rgba(12,166,183,0.24)]"
              >
                {/* Left Full-Height Tinted Icon Spine */}
                <div
                  className={`flex w-16 shrink-0 items-center justify-center border-r border-[#E5EAF0] transition-all duration-300 group-hover:border-[#0CA6B7] group-hover:bg-[#0CA6B7] group-hover:text-white sm:w-20 ${item.spineBg} ${item.spineText}`}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.9}
                    className="transition-transform duration-300 group-hover:scale-110 sm:h-[26px] sm:w-[26px]"
                  />
                </div>

                {/* Right Card Body */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="min-w-0 break-words text-base font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0CA6B7] sm:text-lg">
                        {item.title}
                      </h3>

                      <span className="shrink-0 rounded-full border border-[#E5EAF0] bg-[#F7FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#536B89] transition-colors group-hover:border-[#BCE9EC] group-hover:bg-[#EAF9FA] group-hover:text-[#0CA6B7]">
                        {item.tag}
                      </span>
                    </div>

                    <p className="mt-2 break-words text-sm leading-6 text-[#536B89]">
                      {item.description}
                    </p>
                  </div>

                  {/* Subtle Resolution Pill */}
                  <div className="mt-3.5 flex items-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BCE9EC]/70 bg-[#F2FCFD] px-3 py-1 text-xs font-semibold text-[#0CA6B7]">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {item.solution}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustryChallenges;