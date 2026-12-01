import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  CalendarDays,
  Clock,
  ArrowUpRight,
  SearchX,
} from "lucide-react";

import { blogs, blogCategories } from "../../data/blogs";

const BlogList = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      blog.title.toLowerCase().includes(search) ||
      blog.excerpt.toLowerCase().includes(search) ||
      blog.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-white py-16">
      <div className="container-custom">

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search
              size={21}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#536B89]"
            />

            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-[#E5EAF0] rounded-xl py-4 pl-14 pr-5 outline-none focus:border-[#0CA6B7]"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {blogCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition ${
                activeCategory === category
                  ? "bg-[#0CA6B7] text-white border-[#0CA6B7]"
                  : "bg-white text-[#536B89] border-[#E5EAF0] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Heading */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#111827]">
            Latest Articles
          </h2>

          <span className="text-sm text-[#536B89]">
            {filteredBlogs.length} Articles
          </span>
        </div>

        {/* Blog Cards */}
        {filteredBlogs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden hover:shadow-xl transition duration-300"
              >
                <Link
                  to={`/blogs/${blog.slug}`}
                  className="block overflow-hidden"
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                  />
                </Link>

                <div className="p-6">
                  <span className="inline-block bg-cyan-50 text-[#0CA6B7] text-xs font-semibold px-3 py-1.5 rounded-full">
                    {blog.category}
                  </span>

                  <Link to={`/blogs/${blog.slug}`}>
                    <h3 className="text-xl font-bold text-[#111827] mt-4 leading-7 group-hover:text-[#0CA6B7] transition">
                      {blog.title}
                    </h3>
                  </Link>

                  <p className="text-[#536B89] text-sm leading-7 mt-3">
                    {blog.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#536B89] mt-5">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} />
                      {blog.date}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Clock size={14} />
                      {blog.readTime}
                    </span>
                  </div>

                  <div className="border-t border-[#E5EAF0] mt-5 pt-5 flex justify-between items-center">
                    <span className="text-sm font-medium text-[#536B89]">
                      {blog.author}
                    </span>

                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="text-[#0CA6B7] font-semibold text-sm inline-flex items-center gap-2"
                    >
                      Read More
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#F7FAFC] rounded-2xl">
            <SearchX
              className="mx-auto text-[#0CA6B7]"
              size={45}
            />

            <h3 className="text-xl font-bold text-[#111827] mt-5">
              No Articles Found
            </h3>

            <p className="text-[#536B89] mt-2">
              Try another keyword or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogList;