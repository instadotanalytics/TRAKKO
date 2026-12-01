import { Helmet } from "react-helmet-async";

import BlogsHero from "../../components/blogs/BlogsHero";
import BlogList from "./BlogList";
import BlogNewsletter from "../../components/blogs/BlogNewsletter";

const Blogs = () => {
  return (
    <>
      <Helmet>
        <title>HR & Workforce Management Blog | TRAKKO</title>

        <meta
          name="description"
          content="Explore TRAKKO articles about HR management, payroll, attendance and workforce management."
        />
      </Helmet>

      <main>
        <BlogsHero />

        <BlogList />

        <BlogNewsletter />
      </main>
    </>
  );
};

export default Blogs;