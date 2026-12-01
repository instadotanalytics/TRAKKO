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
  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Industries
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Solutions for Different Business Industries
          </h2>

          <p className="text-[#536B89] leading-7 mt-5">
            From corporate offices to field-based operations, organize your
            workforce with tools designed to support different business needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <IndustryCard key={industry.title} {...industry} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesGrid;