import {
  FileText,
  MessageCircle,
  Monitor,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Submit Your Request",
    description:
      "Share your company information and workforce requirements through the demo form.",
  },
  {
    icon: MessageCircle,
    number: "02",
    title: "Connect With Our Team",
    description:
      "The TRAKKO team can review your requirements and coordinate the next steps.",
  },
  {
    icon: Monitor,
    number: "03",
    title: "Explore TRAKKO",
    description:
      "Discover relevant workforce management features through a product demonstration.",
  },
];

const DemoProcess = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#0CA6B7] font-semibold">
            Simple Process
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            How to Book Your Demo
          </h2>

          <p className="text-[#536B89] mt-5 leading-7">
            Getting started is simple. Follow these steps to request your
            TRAKKO product demonstration.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative bg-[#F7FAFC] border border-[#E5EAF0] rounded-2xl p-8"
            >
              <div className="flex justify-between items-center">
                <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center">
                  <step.icon className="text-[#0CA6B7]" size={28} />
                </div>

                <span className="text-3xl font-bold text-cyan-100">
                  {step.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#111827] mt-7">
                {step.title}
              </h3>

              <p className="text-[#536B89] leading-7 mt-3">
                {step.description}
              </p>

              {index !== steps.length - 1 && (
                <ArrowRight
                  className="hidden md:block absolute -right-7 top-1/2 -translate-y-1/2 text-[#0CA6B7] z-10"
                  size={24}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DemoProcess;