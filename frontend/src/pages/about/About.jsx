import { Helmet } from "react-helmet-async";
import AboutHero from "../../components/about/AboutHero";
import WhoWeAre from "../../components/about/WhoWeAre";
import MissionVision from "../../components/about/MissionVision";
import WhyChooseUs from "../../components/about/WhyChooseUs";
import CoreValues from "../../components/about/CoreValues";
import AboutCTA from "../../components/about/AboutCTA";

// About Page Components


const About = () => {
  return (
    <>
      {/* SEO Metadata */}
      <Helmet>
        <title>About TRAKKO | HRMS & Workforce Management Platform</title>

        <meta
          name="description"
          content="Learn about TRAKKO, a workforce management platform designed to simplify employee management, HR operations, attendance, payroll and workforce activities."
        />

        <meta
          name="keywords"
          content="About TRAKKO, HRMS Platform, Workforce Management Software, Employee Management Software, HR Solutions"
        />

        <meta
          property="og:title"
          content="About TRAKKO | Simplifying Workforce Management"
        />

        <meta
          property="og:description"
          content="Discover TRAKKO's mission, vision and approach to simplifying workforce management for businesses."
        />

        <meta property="og:type" content="website" />

        <meta name="robots" content="index, follow" />
      </Helmet>

      <main>
        {/* 1. About Hero */}
        <AboutHero/>

        {/* 2. Who We Are */}
        <WhoWeAre/>

        {/* 3. Mission & Vision */}
        <MissionVision/>

        {/* 4. Why Choose Us */}
        <WhyChooseUs/>

        {/* 5. Core Values */}
        <CoreValues/>

        {/* 6. About CTA */}
        <AboutCTA/>
      </main>
    </>
  );
};

export default About;