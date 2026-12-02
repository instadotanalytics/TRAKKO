import { useState } from "react";
import { ChevronDown, MessageCircleQuestion, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "How can I contact the TRAKKO team?",
    answer:
      "You can submit your inquiry through the contact form on this page. Official email and phone details can also be added to the contact information section.",
  },
  {
    question: "Can I request a product demonstration?",
    answer:
      "Yes. Visit the Book a Demo page and submit your business details to request a product demonstration.",
  },
  {
    question: "What information should I include in my inquiry?",
    answer:
      "Include your name, business email, company name and a short description of what you want to know about TRAKKO.",
  },
  {
    question: "Can I ask about workforce management features?",
    answer:
      "Yes. You can contact the TRAKKO team to discuss employee management, attendance, payroll and other workforce management capabilities.",
  },
  {
    question: "Will I receive a response after submitting the form?",
    answer:
      "The current contact form is a frontend demo. Email notifications and inquiry storage will work after backend integration.",
  },
];

const ContactFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="bg-[#F7FAFC] py-16 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          
          {/* Left: Editorial Header */}
          <div className="flex flex-col items-start lg:pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
              <MessageCircleQuestion size={14} />
              FAQs
            </span>
            
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            
            <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base">
              Can't find the answer you're looking for? Please chat to our
              friendly team.
            </p>
            
            <a
              href="#contact-form"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white border border-[#E5EAF0] px-5 py-3 text-sm font-semibold text-[#111827] shadow-sm transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
            >
              Get in touch
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: Accordion */}
          <div className="flex flex-col gap-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              
              return (
                <div
                  key={faq.question}
                  className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#0CA6B7] bg-white shadow-[0_8px_24px_-8px_rgba(12,166,183,0.15)]"
                      : "border-[#E5EAF0] bg-white hover:border-[#0CA6B7]/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className={`text-sm font-bold sm:text-base transition-colors ${isOpen ? "text-[#0CA6B7]" : "text-[#111827]"}`}>
                      {faq.question}
                    </span>

                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen ? "bg-[#0CA6B7] text-white rotate-180" : "bg-[#F7FAFC] text-[#536B89] group-hover:bg-[#EAF9FA] group-hover:text-[#0CA6B7]"
                    }`}>
                      <ChevronDown size={16} />
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 pt-0 text-sm leading-7 text-[#536B89] sm:px-6 sm:pb-6">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;