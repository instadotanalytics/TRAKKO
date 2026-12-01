import { Helmet } from "react-helmet-async";

import ContactHero from "../../components/contact/ContactHero";
import ContactInfo from "../../components/contact/ContactInfo";
import ContactForm from "../../components/contact/ContactForm";
import ContactMap from "../../components/contact/ContactMap";
import ContactFAQ from "../../components/contact/ContactFAQ";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | TRAKKO Workforce Management</title>

        <meta
          name="description"
          content="Contact TRAKKO to learn more about workforce management, employee management, attendance and payroll solutions."
        />
      </Helmet>

      <main>
        <ContactHero />

        <ContactInfo />

        <ContactForm />

        <ContactMap />

        <ContactFAQ />
      </main>
    </>
  );
};

export default Contact;