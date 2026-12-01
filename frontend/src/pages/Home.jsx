import { Helmet } from "react-helmet-async";

// Home Page Components
import Hero from "../components/home/Hero";
import DashboardPreview from "../components/home/DashboardPreview";
import TrustSection from "../components/home/TrustSection";
import FeaturesSection from "../components/home/FeaturesSection";
import SolutionsSection from "../components/home/SolutionsSection";
import HowItWorks from "../components/home/HowItWorks";
import ReportsSection from "../components/home/ReportsSection";
import PricingSection from "../components/home/PricingSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import CTASection from "../components/home/CTASection";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>
          TRAKKO | Smart HRMS & Workforce Management Software
        </title>

        <meta
          name="description"
          content="Simplify employee management, attendance tracking, payroll, leave management, field workforce tracking and HR operations with TRAKKO."
        />

        <meta
          name="keywords"
          content="HRMS Software, Workforce Management, Employee Management, Payroll Software, Attendance Management, Field Employee Tracking, HR Software"
        />

        <meta
          property="og:title"
          content="TRAKKO | Smart HRMS & Workforce Management"
        />

        <meta
          property="og:description"
          content="Manage your workforce smarter with TRAKKO. Simplify HR, attendance, payroll and employee operations."
        />

        <meta property="og:type" content="website" />

        <meta name="robots" content="index, follow" />
      </Helmet>

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Dashboard Preview */}
        <section className="bg-white py-10">
          <div className="container-custom">
            <div className="mx-auto max-w-4xl">
              <DashboardPreview />
            </div>
          </div>
        </section>

        {/* 3. Why Choose TRAKKO */}
        <TrustSection />

        {/* 4. Platform Features */}
        <FeaturesSection />

        {/* 5. Business Solutions */}
        <SolutionsSection />

        {/* 6. How It Works */}
        <HowItWorks />

        {/* 7. Reports & Analytics */}
        <ReportsSection />

        {/* 8. Pricing Plans */}
        <PricingSection />

        {/* 9. Customer Testimonials */}
        <TestimonialsSection />

        {/* 10. Final CTA */}
        <CTASection />
      </main>
    </>
  );
};

export default Home;