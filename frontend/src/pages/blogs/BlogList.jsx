import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  X,
  CalendarDays,
  Clock,
  ArrowUpRight,
  SearchX,
  RotateCcw,
} from "lucide-react";

import { blogs, blogCategories } from "../../data/blogs";

const BlogList = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const search = searchTerm.trim().toLowerCase();

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;

    const matchesSearch =
      !search ||
      blog.title.toLowerCase().includes(search) ||
      blog.excerpt.toLowerCase().includes(search) ||
      blog.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  const hasFilters = search || activeCategory !== "All";

  const handleReset = () => {
    setSearchTerm("");
    setActiveCategory("All");
  };

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-custom">
        
        {/* Top Section: Search & Categories */}
        <div className="mx-auto mb-10 flex max-w-5xl flex-col items-center gap-5">
          
          {/* Search Bar */}
          <div className="relative w-full max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8493A7]"
            />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search articles"
              className="w-full rounded-xl border border-[#E5EAF0] bg-white py-3.5 pl-11 pr-11 text-sm text-[#111827] outline-none transition placeholder:text-[#8493A7] focus:border-[#0CA6B7] focus:ring-4 focus:ring-[#0CA6B7]/10"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#8493A7] transition hover:bg-[#F7FAFC] hover:text-[#111827]"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Categories - One line on Desktop */}
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            {blogCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? "bg-[#0CA6B7] text-white shadow-sm"
                      : "border border-[#E5EAF0] bg-white text-[#536B89] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-t border-[#E5EAF0] pt-6">
          <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
            {hasFilters ? "Matching Articles" : "Latest Articles"}
          </h2>

          <div className="flex items-center gap-3">
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0CA6B7] hover:underline"
              >
                <RotateCcw size={12} />
                Clear
              </button>
            )}
            <span className="text-sm text-[#536B89]">
              {filteredBlogs.length}{" "}
              {filteredBlogs.length === 1 ? "Article" : "Articles"}
            </span>
          </div>
        </div>

        {/* Compact Cards Grid (3 Columns) */}
        {filteredBlogs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white transition hover:-translate-y-1 hover:border-[#BCE9EC] hover:shadow-[0_16px_32px_-20px_rgba(12,166,183,0.4)]"
              >
                <Link to={`/blogs/${blog.slug}`} className="overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  {/* Category & Read Time Row */}
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="inline-block rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-[#0CA6B7]">
                      {blog.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium text-[#8493A7]">
                      <Clock size={12} />
                      {blog.readTime}
                    </span>
                  </div>

                  <Link to={`/blogs/${blog.slug}`}>
                    <h3 className="line-clamp-2 text-lg font-bold leading-6 text-[#111827] transition group-hover:text-[#0CA6B7]">
                      {blog.title}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#536B89]">
                    {blog.excerpt}
                  </p>

                  {/* Footer aligned to bottom */}
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#F1F5F9] mt-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#8493A7]">
                      <CalendarDays size={13} />
                      {blog.date}
                    </span>
                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0CA6B7]"
                    >
                      Read
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E5EAF0] bg-[#F7FAFC] py-16 text-center">
            <SearchX className="mx-auto text-[#0CA6B7]" size={40} />
            <h3 className="mt-4 text-lg font-bold text-[#111827]">
              No articles found
            </h3>
            <p className="mt-1.5 text-sm text-[#536B89]">
              Try a different keyword or category.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0B93A2]"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogList;