import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Which industries can use TRAKKO?",
    answer:
      "TRAKKO's workforce management capabilities can support corporate offices, retail, manufacturing, logistics, healthcare, education, hospitality and other businesses.",
  },
  {
    question: "Can TRAKKO manage employees across multiple locations?",
    answer:
      "TRAKKO includes multiple-location workforce management capabilities to help businesses organize employees across different locations.",
  },
  {
    question: "Can field employees use TRAKKO?",
    answer:
      "TRAKKO includes field workforce management capabilities, including supported location and attendance features.",
  },
  {
    question: "Does TRAKKO support employee attendance?",
    answer:
      "Yes. Attendance management is one of the workforce management capabilities offered by TRAKKO.",
  },
  {
    question: "Can TRAKKO help manage payroll?",
    answer:
      "TRAKKO includes payroll-related features such as salary management and salary slips. Available features depend on your product configuration.",
  },
  {
    question: "How can I see TRAKKO in action?",
    answer:
      "You can book a demo with the TRAKKO team to understand how the platform can support your business requirements.",
  },
];

const IndustriesFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-[#0CA6B7] font-semibold">FAQs</span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Frequently Asked Questions
          </h2>

          <p className="text-[#536B89] mt-4">
            Learn more about TRAKKO and its industry solutions.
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

export default IndustriesFAQ;