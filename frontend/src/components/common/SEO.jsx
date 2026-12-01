import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "TRAKKO | Smart HRMS & Workforce Management",
  description = "Simplify employee management, payroll, attendance and workforce operations with TRAKKO.",
  keywords = "HRMS, workforce management, employee management, payroll, attendance management",
  canonical = "",
}) => {
  const siteUrl = "https://trakko.si";

  const canonicalUrl = canonical
    ? `${siteUrl}${canonical}`
    : undefined;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta name="keywords" content={keywords} />

      <meta name="robots" content="index, follow" />

      {canonicalUrl && (
        <link rel="canonical" href={canonicalUrl} />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl || siteUrl} />
      <meta property="og:site_name" content="TRAKKO" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SEO;