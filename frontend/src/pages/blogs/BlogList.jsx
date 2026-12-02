
import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  SearchX,
  Loader2,
} from "lucide-react";

import { getPublicBlogs } from "../../services/blogService";
import { getCategories } from "../../services/categoryService";
import BlogCard from "../../components/blogs/BlogCard";

const BlogList = () => {
  const [params, setParams] = useSearchParams();

  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [error, setError] = useState("");

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const query = (params.get("q") || "").trim();
  const category = params.get("category") || "All";
  const page = Number(params.get("page")) || 1;

  // Fetch Blogs
  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getPublicBlogs({
        page,
        limit: 9,
        search: query,
        category: category === "All" ? "" : category,
      });

      const blogList = Array.isArray(result?.blogs)
        ? result.blogs
        : [];

      setBlogs(blogList);

      setPagination(
        result?.pagination || {
          page,
          totalPages: 1,
          total: blogList.length,
        }
      );
    } catch (err) {
      console.error("Blog loading error:", err);

      setBlogs([]);

      setError(
        err.response?.data?.message ||
          "Unable to load articles. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [page, query, category]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  // Fetch Categories
  useEffect(() => {
    let mounted = true;

    const fetchCategories = async () => {
      try {
        const result = await getCategories();

        const list = Array.isArray(result)
          ? result
          : result?.categories || [];

        if (mounted) {
          setCategories(
            list.filter((item) => item.isActive !== false)
          );
        }
      } catch (err) {
        console.error("Category loading error:", err);
      } finally {
        if (mounted) {
          setCategoryLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      mounted = false;
    };
  }, []);

  // Category Filter
  const selectCategory = (value) => {
    const next = new URLSearchParams(params);

    if (value === "All") {
      next.delete("category");
    } else {
      next.set("category", value);
    }

    next.delete("page");

    setParams(next, {
      replace: true,
      preventScrollReset: true,
    });
  };

  // Pagination
  const changePage = (newPage) => {
    const next = new URLSearchParams(params);

    next.set("page", String(newPage));

    setParams(next, {
      preventScrollReset: true,
    });

    document
      .getElementById("latest-articles")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="latest-articles"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-white to-[#F2FAFB] py-12 sm:py-16"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#DDF5F7]/70 blur-3xl" />

      <div className="pointer-events-none absolute -right-28 bottom-0 h-72 w-72 rounded-full bg-[#DDF5F7]/70 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-4 py-2 text-sm font-semibold text-[#0B7A87]">
            <BookOpen size={16} />
            Latest Articles
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Latest Articles &amp; Insights
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base">
            Explore expert articles, HR trends and practical insights
            to build a more productive and engaged workplace.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="mt-8 flex flex-wrap justify-center gap-2.5"
          role="group"
          aria-label="Filter articles by category"
        >
          <button
            type="button"
            onClick={() => selectCategory("All")}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              category === "All"
                ? "border-[#0CA6B7] bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/20"
                : "border-[#D5EAEC] bg-white text-[#536B89] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
            }`}
          >
            All Articles
          </button>

          {!categoryLoading &&
            categories.map((item) => {
              const value = item.slug || item._id;

              return (
                <button
                  key={item._id || value}
                  type="button"
                  onClick={() => selectCategory(value)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                    category === value
                      ? "border-[#0CA6B7] bg-[#0CA6B7] text-white shadow-md shadow-[#0CA6B7]/20"
                      : "border-[#D5EAEC] bg-white text-[#536B89] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
        </div>

        {/* Search Result Information */}
        {query && (
          <div className="mt-6 text-center text-sm text-[#536B89]">
            Showing results for{" "}
            <span className="font-bold text-[#111827]">
              "{query}"
            </span>

            <button
              type="button"
              onClick={() => {
                const next = new URLSearchParams(params);

                next.delete("q");
                next.delete("page");

                setParams(next, {
                  replace: true,
                  preventScrollReset: true,
                });
              }}
              className="ml-3 font-semibold text-[#0CA6B7] hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-9 flex items-center justify-between border-b border-[#E5EAF0] pb-4">
          <h3 className="text-xl font-bold text-[#111827] sm:text-2xl">
            {query ? "Matching Articles" : "Explore Articles"}
          </h3>

          <span className="text-sm text-[#536B89]">
            {pagination.total} Articles
          </span>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center">
            <Loader2
              size={38}
              className="animate-spin text-[#0CA6B7]"
            />

            <p className="mt-4 text-sm text-[#536B89]">
              Loading latest articles...
            </p>
          </div>
        ) : error ? (
          /* Error */
          <div className="mt-10 rounded-2xl border border-red-100 bg-white px-5 py-14 text-center">
            <h3 className="text-xl font-bold text-[#111827]">
              Unable to load articles
            </h3>

            <p className="mt-2 text-sm text-[#536B89]">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchBlogs}
              className="mt-5 rounded-lg bg-[#0CA6B7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#098C9B]"
            >
              Try Again
            </button>
          </div>
        ) : blogs.length > 0 ? (
          <>
            {/* Blog Cards */}
            <div className="mt-9 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <BlogCard
                  key={blog._id || blog.id || blog.slug}
                  blog={blog}
                />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">

                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => changePage(page - 1)}
                  className="rounded-lg border border-[#D5EAEC] bg-white px-4 py-2 text-sm font-semibold text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="px-4 text-sm font-semibold text-[#536B89]">
                  Page {page} of {pagination.totalPages}
                </span>

                <button
                  type="button"
                  disabled={page >= pagination.totalPages}
                  onClick={() => changePage(page + 1)}
                  className="rounded-lg border border-[#D5EAEC] bg-white px-4 py-2 text-sm font-semibold text-[#536B89] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="mt-10 rounded-2xl border border-[#E5EAF0] bg-white px-5 py-16 text-center shadow-sm">
            <SearchX
              size={42}
              className="mx-auto text-[#0CA6B7]"
            />

            <h3 className="mt-5 text-xl font-bold text-[#111827]">
              No Articles Found
            </h3>

            <p className="mt-2 text-sm text-[#536B89]">
              Try another keyword or select a different category.
            </p>
          </div>
        )}

        {/* View All */}
        {blogs.length > 0 && pagination.total > 9 && (
          <div className="mt-10 text-center">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-[#0CA6B7] bg-white px-7 py-3 text-sm font-bold text-[#0CA6B7] transition hover:bg-[#0CA6B7] hover:text-white"
            >
              View All Articles
              <ArrowRight size={17} />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default BlogList;
