import { Helmet } from "react-helmet-async";
import { ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "1. Introduction",
    content:
      "Welcome to TRAKKO. We respect your privacy and are committed to protecting the personal information you share with us through our website and services.",
  },
  {
    title: "2. Information We Collect",
    content:
      "We may collect information that you voluntarily provide, including your name, email address, phone number, company name and other details submitted through contact forms, demo requests and newsletter subscriptions.",
  },
  {
    title: "3. How We Use Your Information",
    content:
      "We may use collected information to respond to enquiries, arrange product demonstrations, provide requested information, send newsletter updates where you have subscribed, improve our website and communicate about our services.",
  },
  {
    title: "4. Information Sharing",
    content:
      "We do not sell your personal information. Information may be shared with service providers who help us operate our website and services, or where disclosure is required by applicable law.",
  },
  {
    title: "5. Data Security",
    content:
      "We take reasonable technical and organisational measures to protect information against unauthorised access, alteration, disclosure or destruction. However, no internet transmission or storage system can be guaranteed to be completely secure.",
  },
  {
    title: "6. Cookies",
    content:
      "Our website may use cookies or similar technologies to support website functionality and understand website usage. You can manage cookies through your browser settings.",
  },
  {
    title: "7. Data Retention",
    content:
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, or as required by applicable legal obligations.",
  },
  {
    title: "8. Your Privacy Rights",
    content:
      "Depending on applicable law, you may have rights to request access to, correction of or deletion of your personal information. You may also unsubscribe from marketing communications at any time.",
  },
  {
    title: "9. Third-Party Links",
    content:
      "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites.",
  },
  {
    title: "10. Policy Updates",
    content:
      "We may update this Privacy Policy periodically. Any updated version will be published on this page with a revised effective date.",
  },
  {
    title: "11. Contact",
    content:
      "For privacy-related questions or requests, please contact TRAKKO through the Contact Us page on our website.",
  },
];

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | TRAKKO</title>
        <meta
          name="description"
          content="Read the TRAKKO Privacy Policy to understand how personal information is collected, used and protected."
        />
        <link
          rel="canonical"
          href="https://trakko.si/privacy-policy"
        />
      </Helmet>

      <main className="min-h-screen bg-[#F7FAFC]">

        <section className="bg-[#101D2C] px-5 py-20 text-center sm:py-24">
          <div className="mx-auto max-w-4xl">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0CA6B7]/20 text-[#7DD8DC]">
              <ShieldCheck size={30} />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#7DD8DC]">
              Your Privacy Matters
            </p>

            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Learn how TRAKKO collects, uses and protects your
              personal information.
            </p>

          </div>
        </section>

        <section className="px-5 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl">

            <div className="mb-8 rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <p className="text-sm leading-7 text-[#536B89]">
                This Privacy Policy explains how TRAKKO handles
                personal information when you visit our website,
                contact us or use our services.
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

export default PrivacyPolicy;