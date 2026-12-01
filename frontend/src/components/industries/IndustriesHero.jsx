import {
  ArrowRight,
  CheckCircle2,
  Factory,
  ShoppingBag,
  Truck,
  Building2,
} from "lucide-react";

const IndustriesHero = () => {
  return (
    <section className="bg-white overflow-hidden">
      <div className="container-custom py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-50 text-[#0CA6B7] text-sm font-semibold mb-6">
            Industries We Serve
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] leading-tight">
            Workforce Management for{" "}
            <span className="text-[#0CA6B7]">Every Industry</span>
          </h1>

          <p className="text-lg text-[#536B89] leading-8 mt-6">
            Every industry has different workforce challenges. TRAKKO helps
            businesses manage employees, attendance, payroll and daily
            operations through one centralized platform.
          </p>

          <div className="space-y-3 mt-7">
            {[
              "Solutions for office and field teams",
              "Centralized employee management",
              "Simplified workforce operations",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#0CA6B7]" size={21} />
                <span className="text-[#536B89]">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="/book-a-demo"
              className="primary-btn inline-flex items-center gap-2"
            >
              Book a Demo <ArrowRight size={18} />
            </a>

            <a href="/contact" className="outline-btn">
              Contact Us
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-10 -right-10 w-72 h-72 bg-cyan-100 rounded-full blur-3xl opacity-60" />

          <div className="relative bg-[#F7FAFC] border border-[#E5EAF0] rounded-3xl p-7 shadow-xl">
            <h3 className="text-xl font-bold text-[#111827] mb-6">
              Industries Overview
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Building2, name: "Corporate" },
                { icon: ShoppingBag, name: "Retail" },
                { icon: Factory, name: "Manufacturing" },
                { icon: Truck, name: "Logistics" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="bg-white border border-[#E5EAF0] rounded-2xl p-6"
                >
                  <item.icon className="text-[#0CA6B7] mb-4" size={30} />
                  <h4 className="font-semibold text-[#111827]">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#536B89] mt-2">
                    Workforce Management
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#536B89] mt-5">
              Illustrative industry categories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;