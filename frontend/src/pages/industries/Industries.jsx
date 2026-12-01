import { Helmet } from "react-helmet-async";

import IndustriesHero from "../../components/industries/IndustriesHero";
import IndustriesGrid from "../../components/industries/IndustriesGrid";
import IndustryChallenges from "../../components/industries/IndustryChallenges";
import IndustryFeatures from "../../components/industries/IndustryFeatures";
import IndustriesBenefits from "../../components/industries/IndustriesBenefits";
import IndustriesFAQ from "../../components/industries/IndustriesFAQ";
import IndustriesCTA from "../../components/industries/IndustriesCTA";

const Industries = () => {
  return (
    <>
      <Helmet>
        <title>Industries We Serve | TRAKKO Workforce Management</title>

        <meta
          name="description"
          content="Explore TRAKKO workforce management solutions for corporate offices, retail, manufacturing, logistics, healthcare, education and more."
        />

        <meta
          name="keywords"
          content="workforce management industries, HRMS for retail, manufacturing workforce management, employee management software"
        />
      </Helmet>

      <main>
        <IndustriesHero />

        <IndustriesGrid />

        <IndustryChallenges />

        <IndustryFeatures />

        <IndustriesBenefits />

        <IndustriesFAQ />

        <IndustriesCTA />
      </main>
    </>
  );
};

export default Industries;