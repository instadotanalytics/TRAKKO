import { ArrowRight, MessageCircle } from "lucide-react";

const ContactHero = () => {
  return (
    <section className="bg-[#F7FAFC]">
      <div className="container-custom py-20 md:py-24 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 text-[#0CA6B7] rounded-full text-sm font-semibold">
          <MessageCircle size={17} />
          Contact TRAKKO
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mt-6 leading-tight">
          Let's Talk About Your{" "}
          <span className="text-[#0CA6B7]">Workforce Needs</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-[#536B89] leading-8 mt-6">
          Have questions about TRAKKO? Our team can help you understand the
          platform and find the right workforce management solution for your
          business.
        </p>

        <a
          href="#contact-form"
          className="primary-btn inline-flex items-center gap-2 mt-8"
        >
          Get in Touch <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
};

export default ContactHero;