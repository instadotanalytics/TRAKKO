import { useState } from "react";
import { ChevronDown } from "lucide-react";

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

  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-[#0CA6B7] font-semibold">
            FAQs
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Contact Us - Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="bg-white border border-[#E5EAF0] rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                className="w-full flex justify-between items-center gap-5 text-left p-5 md:p-6"
              >
                <span className="font-semibold text-[#111827]">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`shrink-0 text-[#0CA6B7] transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 md:px-6 pb-6 text-[#536B89] leading-7">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;