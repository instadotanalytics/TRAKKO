import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What types of businesses can use TRAKKO?",
    answer:
      "TRAKKO's workforce management features can support businesses with office employees, field teams, remote employees and multiple work locations.",
  },
  {
    question: "Can TRAKKO manage office and field employees?",
    answer:
      "Yes. TRAKKO is designed to help businesses organize office and field workforce activities through a centralized platform.",
  },
  {
    question: "Can I manage employee attendance?",
    answer:
      "TRAKKO includes attendance management capabilities to help businesses organize employee attendance and working-hour records.",
  },
  {
    question: "Does TRAKKO support payroll management?",
    answer:
      "TRAKKO includes payroll-related capabilities such as salary management and salary slips. Available functionality depends on your product configuration.",
  },
  {
    question: "Can I manage multiple office locations?",
    answer:
      "TRAKKO supports workforce management for businesses with multiple office locations.",
  },
  {
    question: "How can I learn more about TRAKKO?",
    answer:
      "You can contact the TRAKKO team or book a demo to learn more about the platform and its features.",
  },
];

const SolutionsFAQ = () => {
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

          <p className="text-[#536B89] mt-4">
            Find answers to common questions about TRAKKO solutions.
          </p>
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

export default SolutionsFAQ;