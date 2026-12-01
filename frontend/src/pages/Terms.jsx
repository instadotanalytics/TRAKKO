import { Helmet } from "react-helmet-async";
import { FileText } from "lucide-react";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing or using the TRAKKO website, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the website.",
  },
  {
    title: "2. About TRAKKO",
    content:
      "TRAKKO provides workforce and human resource management software features intended to help organisations manage employee information, attendance, payroll-related workflows and other workforce operations.",
  },
  {
    title: "3. Website Use",
    content:
      "You agree to use this website only for lawful purposes. You must not attempt to interfere with website operations, gain unauthorised access to systems or misuse any information available through the website.",
  },
  {
    title: "4. Account and Access",
    content:
      "Access to the TRAKKO application may require authorised account credentials. You are responsible for keeping your login details secure and for activities carried out through your authorised account.",
  },
  {
    title: "5. Product Information",
    content:
      "Website descriptions of TRAKKO features are provided for general informational purposes. Actual functionality, availability and service terms may depend on the selected product plan and applicable agreement.",
  },
  {
    title: "6. Intellectual Property",
    content:
      "Unless otherwise stated, the TRAKKO website content, branding, graphics, design and materials are protected by applicable intellectual property laws. You may not reproduce or distribute them without appropriate permission.",
  },
  {
    title: "7. User Submissions",
    content:
      "When submitting information through our website, you confirm that the information is accurate to the best of your knowledge and that you have the right to provide it.",
  },
  {
    title: "8. Third-Party Services",
    content:
      "Our website or application may integrate with third-party services. Their availability and use may be subject to separate terms and privacy policies.",
  },
  {
    title: "9. Disclaimer",
    content:
      "The website is provided on an as-available basis. To the extent permitted by applicable law, TRAKKO does not guarantee uninterrupted access or that all website information will always be error-free.",
  },
  {
    title: "10. Limitation of Liability",
    content:
      "To the extent permitted by applicable law, TRAKKO shall not be liable for indirect or consequential losses arising from the use of, or inability to use, the website.",
  },
  {
    title: "11. Changes to These Terms",
    content:
      "We may update these Terms & Conditions periodically. Updated terms will be published on this page, together with a revised effective date.",
  },
  {
    title: "12. Governing Law",
    content:
      "These terms are subject to applicable laws. The specific governing law and jurisdiction should be confirmed in the final agreement applicable to TRAKKO.",
  },
  {
    title: "13. Contact",
    content:
      "For questions about these Terms & Conditions, please contact TRAKKO through the Contact Us page on our website.",
  },
];

const Terms = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | TRAKKO</title>
        <meta
          name="description"
          content="Read the TRAKKO Terms and Conditions for information about using our website and services."
        />
        <link
          rel="canonical"
          href="https://trakko.si/terms-and-conditions"
        />
      </Helmet>

      <main className="min-h-screen bg-[#F7FAFC]">

        <section className="bg-[#101D2C] px-5 py-20 text-center sm:py-24">
          <div className="mx-auto max-w-4xl">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0CA6B7]/20 text-[#7DD8DC]">
              <FileText size={30} />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#7DD8DC]">
              Website Guidelines
            </p>

            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Terms & Conditions
            </h1>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Please read these terms before using the TRAKKO website.
            </p>

          </div>
        </section>

        <section className="px-5 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl">

            <div className="mb-8 rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <p className="text-sm leading-7 text-[#536B89]">
                These Terms & Conditions describe the general rules
                for accessing and using the TRAKKO website and its
                publicly available information.
              </p>

              <p className="mt-3 text-xs text-[#8A9AAF]">
                Effective date: 30 November 2026
              </p>
            </div>

            <div className="space-y-5">
              {sections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-2xl border border-[#E5EAF0] bg-white p-6 sm:p-8"
                >
                  <h2 className="text-lg font-bold text-[#111827]">
                    {section.title}
                  </h2>

                  <p className="mt-3 text-sm leading-8 text-[#536B89]">
                    {section.content}
                  </p>
                </article>
              ))}
            </div>

          </div>
        </section>

      </main>
    </>
  );
};

export default Terms;