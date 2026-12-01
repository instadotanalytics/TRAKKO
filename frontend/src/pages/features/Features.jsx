import { Helmet } from "react-helmet-async";

// Features Components
import FeaturesHero from "../../components/features/FeaturesHero";
import EmployeeManagement from "../../components/features/EmployeeManagement";
import AttendanceManagement from "../../components/features/AttendanceManagement";
import PayrollManagement from "../../components/features/PayrollManagement";
import WorkforceTracking from "../../components/features/WorkforceTracking";
import LeaveExpenseManagement from "../../components/features/LeaveExpenseManagement";
import ReportsManagement from "../../components/features/ReportsManagement";
import AdditionalFeatures from "../../components/features/AdditionalFeatures";
import FeaturesFAQ from "../../components/features/FeaturesFAQ";
import FeaturesCTA from "../../components/features/FeaturesCTA";

const Features = () => {
  return (
    <>
      <Helmet>
        <title>
          TRAKKO Features | HRMS & Workforce Management Software
        </title>

        <meta
          name="description"
          content="Explore TRAKKO features including employee management, attendance tracking, payroll, geo-fencing, leave management, expense tracking, timesheets and workforce reports."
        />

        <meta
          name="keywords"
          content="HRMS Features, Employee Management, Payroll Management, Attendance Software, Geo-Fencing, Workforce Tracking, Leave Management, Timesheet Software"
        />

        <meta
          property="og:title"
          content="TRAKKO Features | Workforce Management Platform"
        />

        <meta
          property="og:description"
          content="Discover the workforce management and HRMS capabilities of TRAKKO."
        />

        <meta property="og:type" content="website" />

        <meta name="robots" content="index, follow" />
      </Helmet>

      <main>
        {/* 1. Hero */}
        <FeaturesHero />

        {/* 2. Employee Management */}
        <EmployeeManagement />

        {/* 3. Attendance Management */}
        <AttendanceManagement />

        {/* 4. Payroll Management */}
        <PayrollManagement />

        {/* 5. Workforce Tracking */}
        <WorkforceTracking />

        {/* 6. Leave & Expense Management */}
        <LeaveExpenseManagement />

        {/* 7. Reports & Analytics */}
        <ReportsManagement />

        {/* 8. Additional Features */}
        <AdditionalFeatures />

        {/* 9. Frequently Asked Questions */}
        <FeaturesFAQ />

        {/* 10. CTA */}
        <FeaturesCTA />
      </main>
    </>
  );
};

export default Features;