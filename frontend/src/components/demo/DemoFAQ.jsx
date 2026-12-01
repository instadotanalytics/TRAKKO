import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How can I request a TRAKKO demo?",
    answer:
      "Fill out the demo request form with your name, business email, company details and workforce requirements.",
  },
  {
    question: "Is the product demo free?",
    answer:
      "Please contact the TRAKKO team to confirm the available demo options and any applicable terms.",
  },
  {
    question: "What information should I provide?",
    answer:
      "Provide your company name, industry, employee count and preferred demo schedule so the team can understand your requirements.",
  },
  {
    question: "Can I request a demo for my specific industry?",
    answer:
      "Yes. You can mention your industry and business requirements in the demo form.",
  },
  {
    question: "Can I choose a preferred date and time?",
    answer:
      "The demo form allows you to provide a preferred date and time. The actual meeting will need to be confirmed by the TRAKKO team.",
  },
];

const DemoFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-[#0CA6B7] font-semibold">
            FAQs
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Frequently Asked Questions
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

export default DemoFAQ;