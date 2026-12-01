import { ArrowRight, MessageCircle } from "lucide-react";

const DemoCTA = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0CA6B7] to-[#1688B5] px-7 py-14 md:px-14 md:py-16 text-center">
          <div className="absolute w-72 h-72 bg-white/10 rounded-full -top-32 -left-20" />

          <div className="absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -right-20" />

          <div className="relative max-w-3xl mx-auto">
            <MessageCircle className="text-white mx-auto mb-5" size={40} />

            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Let's Make Workforce Management Simpler
            </h2>

            <p className="text-white/90 text-lg leading-8 mt-5">
              Take the next step towards a more organized approach to employee
              and workforce management.
            </p>

            <a
              href="#demo-form"
              className="inline-flex items-center gap-2 bg-white text-[#0CA6B7] px-7 py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition mt-8"
            >
              Request Your Demo <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoCTA;