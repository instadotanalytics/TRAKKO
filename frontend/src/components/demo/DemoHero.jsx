import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Users,
  Clock,
} from "lucide-react";

const DemoHero = () => {
  return (
    <section className="bg-[#F7FAFC] overflow-hidden">
      <div className="container-custom py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 text-[#0CA6B7] rounded-full text-sm font-semibold">
            <CalendarCheck size={17} />
            Book a Demo
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] leading-tight mt-6">
            See How TRAKKO Can Simplify Your{" "}
            <span className="text-[#0CA6B7]">Workforce Management</span>
          </h1>

          <p className="text-lg text-[#536B89] leading-8 mt-6">
            Discover how TRAKKO helps businesses manage employees, attendance,
            payroll and everyday workforce activities through one platform.
          </p>

          <div className="space-y-4 mt-8">
            {[
              "Explore workforce management features",
              "Understand how the platform works",
              "Discuss your business requirements",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#0CA6B7]" size={21} />
                <span className="text-[#536B89]">{item}</span>
              </div>
            ))}
          </div>

          <a
            href="#demo-form"
            className="primary-btn inline-flex items-center gap-2 mt-9"
          >
            Request a Demo <ArrowRight size={18} />
          </a>
        </div>

        <div className="relative">
          <div className="absolute -top-10 -right-10 w-72 h-72 bg-cyan-100 rounded-full blur-3xl opacity-60" />

          <div className="relative bg-white border border-[#E5EAF0] rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center">
              <CalendarCheck size={34} className="text-[#0CA6B7]" />
            </div>

            <h3 className="text-2xl font-bold text-[#111827] mt-6">
              Schedule Your Product Demo
            </h3>

            <p className="text-[#536B89] mt-3 leading-7">
              Share a few details about your business so the TRAKKO team can
              understand your requirements.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-[#F7FAFC] rounded-xl p-5">
                <Users className="text-[#0CA6B7]" size={26} />
                <h4 className="font-semibold text-[#111827] mt-3">
                  Your Team
                </h4>
                <p className="text-xs text-[#536B89] mt-1">
                  Workforce requirements
                </p>
              </div>

              <div className="bg-[#F7FAFC] rounded-xl p-5">
                <Clock className="text-[#0CA6B7]" size={26} />
                <h4 className="font-semibold text-[#111827] mt-3">
                  Your Schedule
                </h4>
                <p className="text-xs text-[#536B89] mt-1">
                  Preferred demo time
                </p>
              </div>
            </div>

            <a
              href="#demo-form"
              className="block text-center bg-[#0CA6B7] text-white rounded-xl py-4 font-semibold mt-7 hover:bg-[#1688B5] transition"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoHero;