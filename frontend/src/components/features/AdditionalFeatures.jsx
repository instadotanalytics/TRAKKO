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
    title: "Timesheet Management",
    description:
      "Maintain daily, weekly and monthly employee timesheet records.",
  },
  {
    icon: CalendarHeart,
    title: "Birthday Reminders",
    description:
      "Keep track of employee birthdays and important employee dates.",
  },
  {
    icon: MessageSquare,
    title: "Employee Complaints",
    description:
      "Organize employee complaints and HR communication records.",
  },
  {
    icon: ShoppingBag,
    title: "Product Cataloguing",
    description:
      "Organize product catalogue information for relevant business workflows.",
  },
  {
    icon: Plane,
    title: "Travel Tracking",
    description:
      "Maintain employee travel requests and travel-related information.",
  },
  {
    icon: Receipt,
    title: "Expense Records",
    description:
      "Organize employee expenses and related submission records.",
  },
  {
    icon: Users,
    title: "Employee Requests",
    description:
      "Manage employee requests through a structured HR workflow.",
  },
  {
    icon: FileText,
    title: "Document Management",
    description:
      "Maintain employee documents and important employment records.",
  },
  {
    icon: MapPin,
    title: "Multiple Locations",
    description:
      "Organize employees and workforce activities across office locations.",
  },
];

const AdditionalFeatures = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-custom">

        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-4 py-2 text-sm font-semibold text-[#0CA6B7]">
            More Capabilities
          </span>

          <h2 className="mt-6 text-3xl font-bold text-[#111827] sm:text-4xl">
            More Tools for Your
            <span className="block text-[#0CA6B7]">
              Everyday Workforce Needs
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#536B89]">
            Explore additional tools that help organize employee
            activities and everyday business workflows.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {additionalFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group flex gap-4 rounded-2xl border border-[#E5EAF0] bg-white p-6 transition hover:-translate-y-1 hover:border-[#BCE9EC] hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7] transition group-hover:bg-[#0CA6B7] group-hover:text-white">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#536B89]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 font-semibold text-[#0CA6B7] transition hover:gap-3"
          >
            Have Questions About Features?
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default AdditionalFeatures;