import { useState } from "react";
import {
  Building2,
  ShoppingBag,
  Factory,
  Truck,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  Hotel,
  Laptop,
} from "lucide-react";

import IndustryCard from "./IndustryCard";

const industries = [
  {
    icon: Building2,
    tag: "Office",
    iconBg: "bg-[#EAF9FA]",
    iconText: "text-[#0CA6B7]",
    title: "Corporate & Offices",
    description:
      "Manage office employees, HR activities, attendance and payroll through one centralized platform.",
    features: [
      "Employee management",
      "Attendance and leave",
      "Payroll and salary slips",
    ],
  },
  {
    icon: ShoppingBag,
    tag: "Stores",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    title: "Retail & Shopping",
    description:
      "Organize store employees, work schedules and attendance across retail locations.",
    features: [
      "Store employee management",
      "Shift scheduling",
      "Multiple locations",
    ],
  },
  {
    icon: Factory,
    tag: "Plant",
    iconBg: "bg-sky-50",
    iconText: "text-[#1688B5]",
    title: "Manufacturing",
    description:
      "Manage workforce activities, employee shifts and working hours across manufacturing teams.",
    features: [
      "Shift management",
      "Overtime tracking",
      "Employee timesheets",
    ],
  },
  {
    icon: Truck,
    tag: "Field",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    title: "Logistics & Transportation",
    description:
      "Coordinate field employees and organize workforce activities across logistics operations.",
    features: [
      "Field employee management",
      "Attendance tracking",
      "Workforce reports",
    ],
  },
  {
    icon: HeartPulse,
    tag: "Care",
    iconBg: "bg-rose-50",
    iconText: "text-rose-500",
    title: "Healthcare",
    description:
      "Organize employee information, attendance and workforce schedules for healthcare teams.",
    features: [
      "Employee records",
      "Shift management",
      "Attendance management",
    ],
  },
  {
    icon: GraduationCap,
    tag: "Campus",
    iconBg: "bg-indigo-50",
    iconText: "text-indigo-600",
    title: "Education",
    description:
      "Manage administrative employees and workforce activities across educational organizations.",
    features: [
      "Staff management",
      "Leave management",
      "Attendance records",
    ],
  },
  {
    icon: BriefcaseBusiness,
    tag: "Services",
    iconBg: "bg-violet-50",
    iconText: "text-violet-600",
    title: "Professional Services",
    description:
      "Keep employee records, timesheets and workforce activities organized for service teams.",
    features: [
      "Employee management",
      "Timesheet tracking",
      "Expense management",
    ],
  },
  {
    icon: Hotel,
    tag: "Hospitality",
    iconBg: "bg-orange-50",
    iconText: "text-orange-500",
    title: "Hospitality",
    description:
      "Organize staff schedules, employee records and workforce operations across hospitality teams.",
    features: [
      "Staff scheduling",
      "Attendance tracking",
      "Multiple locations",
    ],
  },
  {
    icon: Laptop,
    tag: "Tech",
    iconBg: "bg-cyan-50",
    iconText: "text-[#0CA6B7]",
    title: "IT & Technology",
    description:
      "Manage office and remote employees with centralized HR and workforce tools.",
    features: [
      "Remote team management",
      "Timesheets",
      "Leave and payroll",
    ],
  },
];

const IndustriesGrid = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = industries[activeIndex] || industries[0];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + industries.length) % industries.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % industries.length);
  };

  return (
    <section className="section-padding overflow-x-hidden bg-[#F7FAFC]">
      <div className="container-custom">
        {/* Compact Centered Header */}
        <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0CA6B7]/25 bg-white px-3.5 py-1 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
            Industries
          </span>

          <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#111827] sm:mt-3 sm:text-3xl md:text-4xl">
            Solutions for Different Business Industries
          </h2>

          <p className="mt-2.5 text-xs leading-6 text-[#536B89] sm:mt-3 sm:text-base sm:leading-7">
            From corporate offices to field-based operations, organize your
            workforce with tools designed to support different business needs.
          </p>
        </div>

        {/* Equal-Height Interactive Layout */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Left: Compact 9-Tile Industry Selector (Same on Mobile, Richer on Desktop) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="grid h-full grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3.5 lg:auto-rows-fr">
              {industries.map((industry, index) => {
                const Icon = industry.icon;
                const isActive = index === activeIndex;
                const isLast = index === industries.length - 1;

                return (
                  <button
                    key={industry.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`group relative flex min-w-0 items-center gap-2.5 overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-200 sm:flex-col sm:items-start sm:justify-between sm:rounded-2xl sm:p-4 ${
                      isLast ? "col-span-2 sm:col-span-1" : ""
                    } ${
                      isActive
                        ? "border-[#0CA6B7] bg-gradient-to-br from-white to-[#F2FCFD] shadow-[0_12px_26px_-12px_rgba(12,166,183,0.28)] ring-1 ring-[#0CA6B7]/20"
                        : "border-[#E5EAF0] bg-white hover:-translate-y-0.5 hover:border-[#0CA6B7]/45 hover:shadow-sm"
                    }`}
                  >
                    {/* Top active accent line (Desktop) */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 hidden h-[2.5px] bg-gradient-to-r from-[#0CA6B7] to-cyan-400 transition-opacity duration-200 sm:block ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-60"
                      }`}
                    />

                    {/* Subtle corner icon watermark (Desktop only) */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-2.5 -bottom-2.5 hidden transition-all duration-300 sm:block ${
                        isActive
                          ? "scale-105 text-[#0CA6B7]/[0.12]"
                          : "text-[#0CA6B7]/[0.05] group-hover:text-[#0CA6B7]/[0.09]"
                      }`}
                    >
                      <Icon size={54} strokeWidth={1.25} />
                    </div>

                    {/* Top Row: Icon + Sector Tag Pill (Tag on Desktop) */}
                    <div className="relative flex shrink-0 items-center justify-between gap-2 sm:w-full">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors sm:h-9 sm:w-9 sm:rounded-xl ${
                          isActive
                            ? "bg-[#0CA6B7] text-white shadow-xs shadow-[#0CA6B7]/30"
                            : `${industry.iconBg} ${industry.iconText}`
                        }`}
                      >
                        <Icon size={17} />
                      </div>

                      <span
                        className={`hidden rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-colors sm:inline-flex ${
                          isActive
                            ? "bg-[#0CA6B7]/15 text-[#0CA6B7]"
                            : "bg-[#F7FAFC] text-[#8493A7] group-hover:bg-[#EAF9FA] group-hover:text-[#0CA6B7]"
                        }`}
                      >
                        {industry.tag}
                      </span>
                    </div>

                    {/* Title + Desktop Micro-Preview */}
                    <div className="relative min-w-0 sm:mt-2.5 sm:w-full">
                      <h3
                        className={`min-w-0 break-words text-xs font-bold leading-snug transition-colors sm:text-[14px] ${
                          isActive
                            ? "text-[#0CA6B7]"
                            : "text-[#111827] group-hover:text-[#0CA6B7]"
                        }`}
                      >
                        {industry.title}
                      </h3>

                      <p className="mt-1 hidden truncate text-[11px] text-[#536B89] sm:block">
                        {industry.features[0]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Industry Detail Card */}
          <div className="min-w-0 lg:col-span-5">
            <IndustryCard
              {...activeIndustry}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesGrid;