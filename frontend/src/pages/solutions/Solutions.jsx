import { Helmet } from "react-helmet-async";


import OfficeSolutions from "../../components/solutions/OfficeSolutions";
import FieldSalesSolutions from "../../components/solutions/FieldSalesSolutions";
import RetailSolutions from "../../components/solutions/RetailSolutions";
import ManufacturingSolutions from "../../components/solutions/ManufacturingSolutions";
import LogisticsSolutions from "../../components/solutions/LogisticsSolutions";
import RemoteTeamSolutions from "../../components/solutions/RemoteTeamSolutions";
import SolutionsBenefits from "../../components/solutions/SolutionsBenefits";
import SolutionsFAQ from "../../components/solutions/SolutionsFAQ";
import SolutionsCTA from "../../components/solutions/SolutionsCTA";
import SolutionsHero from "../../components/solutions/SolutionsHero";

const Solutions = () => {
  return (
    <>
      <Helmet>
        <title>Workforce Management Solutions | TRAKKO</title>

        <meta
          name="description"
          content="Explore TRAKKO workforce management solutions for office teams, field sales, retail, manufacturing, logistics and remote employees."
        />

        <meta
          name="keywords"
          content="workforce management solutions, employee management software, field workforce management, HRMS solutions, attendance management"
        />
      </Helmet>

      <main>
        <SolutionsHero/>

        <OfficeSolutions />

        <FieldSalesSolutions />

        <RetailSolutions />

        <ManufacturingSolutions />

        <LogisticsSolutions />

        <RemoteTeamSolutions />

        <SolutionsBenefits />

        <SolutionsFAQ />

        <SolutionsCTA />
      </main>
    </>
  );
};

export default Solutions;