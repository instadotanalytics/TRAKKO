import { ArrowRight, MessageCircle } from "lucide-react";

const SolutionsCTA = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0CA6B7] to-[#1688B5] px-7 py-14 md:px-14 md:py-16 text-center">
          <div className="absolute w-72 h-72 bg-white/10 rounded-full -top-32 -left-20" />
          <div className="absolute w-72 h-72 bg-white/10 rounded-full -bottom-40 -right-20" />

          <div className="relative max-w-3xl mx-auto">
            <MessageCircle className="text-white mx-auto mb-5" size={40} />

            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Ready to Simplify Your Workforce Management?
            </h2>

            <p className="text-white/90 text-lg leading-8 mt-5">
              Discover how TRAKKO can help organize your employees, attendance,
              payroll and daily workforce operations.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <a
                href="/book-a-demo"
                className="inline-flex items-center gap-2 bg-white text-[#0CA6B7] px-7 py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition"
              >
                Book a Demo <ArrowRight size={18} />
              </a>

              <a
                href="/contact"
                className="border border-white text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsCTA;