import { Helmet } from "react-helmet-async";


import DemoHero from "./DemoHero";
import DemoBenefits from "./DemoBenefits";
import DemoForm from "./DemoForm";
import DemoProcess from "./DemoProcess";
import DemoFAQ from "./DemoFAQ";
import DemoCTA from "./DemoCTA";

const BookDemo = () => {
  return (
    <>
      <Helmet>
        <title>Book a Demo | TRAKKO Workforce Management</title>

        <meta
          name="description"
          content="Request a TRAKKO product demo to explore employee management, attendance, payroll and workforce management capabilities."
        />

        <meta
          name="keywords"
          content="book HRMS demo, workforce management demo, employee management software demo, attendance software demo"
        />
      </Helmet>

      <main>
        <DemoHero/>

        <DemoBenefits/>

        <DemoForm/>

        <DemoProcess/>

        <DemoFAQ/>

        <DemoCTA/>
      </main>
    </>
  );
};

export default BookDemo;