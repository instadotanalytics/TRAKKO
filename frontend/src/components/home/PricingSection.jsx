import {
  Check,
  ArrowRight,
  Building2,
  Rocket,
  Crown,
  Headphones,
} from "lucide-react";

import { Link } from "react-router-dom";
import Container from "../common/Container";

const pricingPlans = [
  {
    name: "Starter",
    tag: "Small Teams",
    description: "Essential workforce management for small businesses.",
    icon: Rocket,
    badge: null,
    features: [
      "Employee Management",
      "Attendance Tracking",
      "Leave Management",
      "Basic Reports",
      "Employee Requests",
      "Email Support",
    ],
  },
  {
    name: "Professional",
    tag: "Growing Teams",
    description: "Advanced workforce tools for growing businesses.",
    icon: Building2,
    badge: "MOST POPULAR",
    features: [
      "Everything in Starter",
      "Advanced Attendance Tracking",
      "Payroll & Salary Management",
      "PF & ESIC Management",
      "Expense Management",
      "Field Employee Tracking",
      "Advanced Reports",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    tag: "Large Orgs",
    description: "Flexible workforce management for larger organizations.",
    icon: Crown,
    badge: null,
    features: [
      "Everything in Professional",
      "Multiple Office Locations",
      "Geo-Fencing Management",
      "Shift Management",
      "Travel Management",
      "Timesheet Management",
      "Custom Reporting",
      "Dedicated Support",
    ],
  },
];

const PricingSection = () => {
  return (
    <section className="w-full overflow-hidden bg-[#F7FAFC] py-14 sm:py-16 lg:py-20">
      <Container>
        {/* Compact Split Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Simple &amp; Flexible Pricing
            </span>

            <h2 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              Choose the Right Plan for{" "}
              <span className="text-[#0CA6B7]">Your Growing Business</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#536B89]">
            Explore TRAKKO workforce management solutions tailored to support
            businesses of different sizes and operational needs.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-9 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => {
            const Icon = plan.icon;
            const popular = Boolean(plan.badge);

            return (
              <div
                key={plan.name}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                  popular
                    ? "border-[#0CA6B7] shadow-lg shadow-[#0CA6B7]/10 ring-1 ring-[#0CA6B7]/20"
                    : "border-[#E5EAF0] shadow-sm hover:border-[#BCE9EC] hover:shadow-md"
                }`}
              >
                {/* Top Accent Strip for Popular Plan */}
                {popular && (
                  <span className="absolute inset-x-0 top-0 h-1 bg-[#0CA6B7]" />
                )}

                {/* Plan Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        popular
                          ? "bg-[#0CA6B7] text-white"
                          : "bg-[#EAF9FA] text-[#0CA6B7]"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold leading-tight text-[#111827]">
                        {plan.name}
                      </h3>
                      <span className="text-[11px] font-medium text-[#8493A7]">
                        {plan.tag}
                      </span>
                    </div>
                  </div>

                  {plan.badge && (
                    <span className="shrink-0 rounded-full bg-[#EAF9FA] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#0CA6B7] ring-1 ring-[#BCE9EC]">
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Short Description */}
                <p className="mt-3 text-[13px] leading-5 text-[#536B89]">
                  {plan.description}
                </p>

                {/* Compact Price Strip */}
                <div
                  className={`mt-4 flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                    popular
                      ? "border-[#BCE9EC] bg-[#F0FBFC]"
                      : "border-[#E5EAF0] bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8493A7]">
                      Pricing
                    </p>
                    <p className="text-base font-extrabold text-[#111827]">
                      Custom Quote
                    </p>
                  </div>

                  <span className="text-right text-[11px] font-medium text-[#536B89]">
                    Tailored to
                    <span className="block text-[#0CA6B7]">team size</span>
                  </span>
                </div>

                {/* Features List */}
                <div className="mt-4 flex-1 border-t border-[#E5EAF0] pt-4">
                  <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#8493A7]">
                    What&apos;s included
                  </p>

                  <ul className="space-y-2">
                    {plan.features.map((feature, idx) => {
                      const isInherited =
                        idx === 0 && feature.startsWith("Everything in");

                      return (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              popular
                                ? "bg-[#0CA6B7] text-white"
                                : "bg-[#EAF9FA] text-[#0CA6B7]"
                            }`}
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>

                          <span
                            className={`text-[13px] leading-5 ${
                              isInherited
                                ? "font-semibold text-[#111827]"
                                : "text-[#536B89]"
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* CTA Button */}
                <Link
                  to="/book-a-demo"
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    popular
                      ? "bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/20 hover:bg-[#098D9B]"
                      : "border border-[#DCE5ED] bg-white text-[#111827] hover:border-[#0CA6B7] hover:bg-[#F0FBFC] hover:text-[#0CA6B7]"
                  }`}
                >
                  Discuss This Plan
                  <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Compact Bottom Support Bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5EAF0] bg-white px-5 py-3.5 shadow-sm sm:flex-row sm:px-6">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7] sm:flex">
              <Headphones size={18} />
            </div>
            <p className="text-xs leading-5 text-[#536B89] sm:text-sm">
              <span className="font-semibold text-[#111827]">
                Need a customized solution?
              </span>{" "}
              Tell us your team size and workflow requirements for a tailored
              plan.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#BCE9EC] bg-[#F0FBFC] px-4 py-2 text-xs font-bold text-[#0CA6B7] transition hover:bg-[#0CA6B7] hover:text-white sm:text-sm"
          >
            Talk to Our Team
            <ArrowRight size={14} />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;