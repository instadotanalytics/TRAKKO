import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, CalendarDays, Clock, User } from "lucide-react";

import { blogs } from "../../data/blogs";

const BlogDetail = () => {
  const { slug } = useParams();

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center bg-[#F7FAFC] px-5">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#111827]">
            Blog Not Found
          </h1>

          <p className="text-[#536B89] mt-3">
            The article you are looking for does not exist.
          </p>

          <Link to="/blogs" className="primary-btn inline-flex mt-7">
            Back to Blogs
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} | TRAKKO</title>

        <meta name="description" content={blog.excerpt} />
      </Helmet>

      <main className="bg-white">
        <section className="bg-[#F7FAFC] py-14 md:py-20">
          <div className="container-custom max-w-4xl">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-[#0CA6B7] font-semibold mb-8"
            >
              <ArrowLeft size={18} />
              Back to Blogs
            </Link>

            <span className="inline-block px-4 py-2 rounded-full bg-cyan-50 text-[#0CA6B7] text-sm font-semibold">
              {blog.category}
            </span>

            <h1 className="text-3xl md:text-5xl font-bold text-[#111827] leading-tight mt-6">
              {blog.title}
            </h1>

            <p className="text-lg text-[#536B89] leading-8 mt-6">
              {blog.excerpt}
            </p>

            <div className="flex flex-wrap gap-5 mt-7 text-sm text-[#536B89]">
              <span className="flex items-center gap-2">
                <User size={16} />
                {blog.author}
              </span>

              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                {blog.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={16} />
                {blog.readTime}
              </span>
            </div>
          </div>
        </section>

        <section className="container-custom max-w-4xl py-12 md:py-16">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-64 md:h-[450px] object-cover rounded-3xl"
          />

          <article className="mt-12 space-y-10">
            {blog.content.map((section, index) => (
              <div key={index}>
                <h2 className="text-2xl md:text-3xl font-bold text-[#111827]">
                  {section.heading}
                </h2>

                <p className="text-[#536B89] text-lg leading-8 mt-4">
                  {section.paragraph}
                </p>
              </div>
            ))}
          </article>

          <div className="mt-14 p-8 rounded-2xl bg-[#F7FAFC] border border-[#E5EAF0]">
            <h3 className="text-2xl font-bold text-[#111827]">
              Explore TRAKKO
            </h3>

            <p className="text-[#536B89] mt-3 leading-7">
              Discover how TRAKKO can help organize employee management,
              attendance and workforce operations.
            </p>

            <Link to="/book-a-demo" className="primary-btn inline-flex mt-6">
              Book a Demo
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default BlogDetail;