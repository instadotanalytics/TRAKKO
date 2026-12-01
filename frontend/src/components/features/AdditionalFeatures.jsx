import { useState } from "react";
import {
  CalendarHeart,
  MessageSquare,
  Clock,
  ShoppingBag,
  Plane,
  Receipt,
  Users,
  FileText,
  MapPin,
  ArrowRight,
} from "lucide-react";

const additionalFeatures = [
  {
    icon: Clock,
    category: "Time & Travel",
    title: "Timesheet Management",
    description:
      "Maintain daily, weekly and monthly employee timesheet records.",
    iconBg: "bg-[#EAF9FA]",
    iconText: "text-[#0CA6B7]",
  },
  {
    icon: CalendarHeart,
    category: "HR & Team",
    title: "Birthday Reminders",
    description:
      "Keep track of employee birthdays and important employee dates.",
    iconBg: "bg-rose-50",
    iconText: "text-rose-500",
  },
  {
    icon: MessageSquare,
    category: "HR & Team",
    title: "Employee Complaints",
    description:
      "Organize employee complaints and HR communication records.",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
  },
  {
    icon: ShoppingBag,
    category: "Operations",
    title: "Product Cataloguing",
    description:
      "Organize product catalogue information for relevant business workflows.",
    iconBg: "bg-violet-50",
    iconText: "text-violet-600",
  },
  {
    icon: Plane,
    category: "Time & Travel",
    title: "Travel Tracking",
    description:
      "Maintain employee travel requests and travel-related information.",
    iconBg: "bg-sky-50",
    iconText: "text-[#1688B5]",
  },
  {
    icon: Receipt,
    category: "Time & Travel",
    title: "Expense Records",
    description:
      "Organize employee expenses and related submission records.",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
  },
  {
    icon: Users,
    category: "HR & Team",
    title: "Employee Requests",
    description:
      "Manage employee requests through a structured HR workflow.",
    iconBg: "bg-orange-50",
    iconText: "text-orange-500",
  },
  {
    icon: FileText,
    category: "Operations",
    title: "Document Management",
    description:
      "Maintain employee documents and important employment records.",
    iconBg: "bg-indigo-50",
    iconText: "text-indigo-600",
  },
  {
    icon: MapPin,
    category: "Operations",
    title: "Multiple Locations",
    description:
      "Organize employees and workforce activities across office locations.",
    iconBg: "bg-cyan-50",
    iconText: "text-[#0CA6B7]",
  },
];

const categories = ["All", "HR & Team", "Time & Travel", "Operations"];

const AdditionalFeatures = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleFeatures =
    selectedCategory === "All"
      ? additionalFeatures
      : additionalFeatures.filter((item) => item.category === selectedCategory);

  return (
    <section className="overflow-x-hidden bg-white py-10 sm:py-12 lg:py-16">
      <div className="container-custom">
        {/* Compact Split Header + Category Filter Pills */}
        <div className="mb-5 flex flex-col gap-4 text-center sm:mb-7 lg:mb-8 lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3 py-1 text-xs font-semibold text-[#0CA6B7] sm:px-3.5 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              More Capabilities
            </span>

            <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#111827] sm:mt-3 sm:text-3xl md:text-4xl">
              More Tools for Your{" "}
              <span className="text-[#0CA6B7]">Everyday Workforce Needs</span>
            </h2>

            <p className="mt-2 text-xs leading-5 text-[#536B89] sm:mt-2.5 sm:text-base sm:leading-6">
              Explore additional tools that help organize employee activities
              and everyday business workflows.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 lg:shrink-0 lg:justify-end">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all duration-200 sm:px-3.5 sm:text-xs ${
                    isSelected
                      ? "bg-[#0CA6B7] text-white shadow-sm shadow-[#0CA6B7]/25"
                      : "border border-[#E5EAF0] bg-[#F7FAFC] text-[#536B89] hover:border-[#0CA6B7]/40 hover:text-[#0CA6B7]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean List on Mobile, Soft Tray + 3x3 Grid on Tablet/Desktop */}
        <div className="sm:rounded-3xl sm:border sm:border-[#E5EAF0] sm:bg-[#F7FAFC] sm:p-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
            {visibleFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group relative flex min-w-0 flex-row items-center gap-3 overflow-hidden rounded-xl border border-[#E5EAF0] bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0CA6B7]/50 hover:bg-gradient-to-br hover:from-white hover:to-[#F2FCFD] hover:shadow-md sm:items-start sm:gap-3.5 sm:rounded-2xl sm:p-4"
                >
                  {/* Top accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0CA6B7] to-cyan-400 transition-transform duration-200 group-hover:scale-x-100"
                  />

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white sm:h-10 sm:w-10 sm:rounded-xl ${feature.iconBg} ${feature.iconText}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-[13px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0CA6B7] sm:text-[15px]">
                      {feature.title}
                    </h3>

                    <p className="mt-0.5 break-words text-[11px] leading-4 text-[#536B89] sm:mt-1 sm:text-xs sm:leading-5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sleek Pill CTA Link */}
        <div className="mt-6 text-center sm:mt-7">
          <a
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F2FCFD] px-5 py-2.5 text-xs font-semibold text-[#0CA6B7] transition hover:border-[#0CA6B7] hover:bg-[#0CA6B7] hover:text-white sm:text-sm"
          >
            Have Questions About Features?
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AdditionalFeatures;