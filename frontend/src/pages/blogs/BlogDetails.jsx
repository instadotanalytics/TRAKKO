import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  User,
  Loader2,
  ExternalLink,
  ArrowRight,
  BookOpen,
  Share2,
  Check,
} from "lucide-react";

import { getPublicBlogBySlug } from "../../services/blogService";

const formatDate = (date) => {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const BlogDetail = () => {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [imgHidden, setImgHidden] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");
        setBlog(null);
        setImgHidden(false);

        if (!slug) {
          throw new Error("Blog URL is invalid.");
        }

        const response = await getPublicBlogBySlug(slug);

        if (isMounted) {
          setBlog(response || null);

          if (!response) {
            setError("The article you are looking for does not exist.");
          }
        }
      } catch (err) {
        console.error("Blog detail error:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "The article you are looking for does not exist."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBlog();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [blog]);

  const handleCopyLink = async () => {
    try {
      if (typeof window !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Clipboard not permitted
    }
  };

  if (loading) {
    return (
      <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F7FAFC]">
        <Loader2 size={42} className="animate-spin text-[#0CA6B7]" />
        <p className="mt-4 text-sm font-medium text-[#536B89]">
          Loading article...
        </p>
      </section>
    );
  }

  if (error || !blog) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-[#F7FAFC] px-5">
        <div className="max-w-md rounded-3xl border border-[#E5EAF0] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF9FA] text-[#0CA6B7]">
            <BookOpen size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#111827] sm:text-3xl">
            Blog Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#536B89]">
            {error || "The article you are looking for does not exist."}
          </p>

          <Link
            to="/blogs"
            className="primary-btn mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#098C9B]"
          >
            <ArrowLeft size={16} />
            Back to Blogs
          </Link>
        </div>
      </section>
    );
  }

  const categoryName =
    typeof blog.category === "object"
      ? blog.category?.name
      : blog.category || "General";

  const authorName = blog.author?.name || "TRAKKO Team";
  const pageTitle = blog.seoTitle || blog.title;
  const pageDescription = blog.seoDescription || blog.excerpt;
  const currentUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const keywords = Array.isArray(blog.seoKeywords)
    ? blog.seoKeywords.join(", ")
    : "";

  return (
    <>
      <Helmet>
        <title>{pageTitle} | TRAKKO</title>
        <meta name="description" content={pageDescription} />
        {keywords && <meta name="keywords" content={keywords} />}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="article" />
        {currentUrl && <meta property="og:url" content={currentUrl} />}
        {blog.featuredImage && (
          <meta property="og:image" content={blog.featuredImage} />
        )}
      </Helmet>

      {/* Top Reading Progress Bar */}
      <div
        className="fixed left-0 top-0 z-50 h-1 w-full bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#0CA6B7] transition-[width] duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <main className="relative overflow-hidden bg-white">
        {/* Article Hero Header */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4FCFD] via-[#FAFEFF] to-white pb-10 pt-8 sm:pb-12 sm:pt-12">
          {/* Corner Wave Accents */}
          <svg
            viewBox="0 0 360 220"
            className="pointer-events-none absolute right-0 top-0 h-44 w-72 opacity-70"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M360 0H70C140 55 210 95 290 155C328 184 348 204 360 220V0Z"
              fill="#E6F8FA"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Top Navigation + Category Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#536B89] shadow-xs transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                >
                  <ArrowLeft size={14} />
                  Back to Blogs
                </Link>

                <span className="inline-flex rounded-full border border-[#CBEFF2] bg-[#EAF9FA] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#0B7A87]">
                  {categoryName}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] shadow-xs transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-600" />
                    <span className="text-emerald-600">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 size={14} className="text-[#0CA6B7]" />
                    <span>Share Article</span>
                  </>
                )}
              </button>
            </div>

            {/* Title & Excerpt */}
            <div className="mt-7 max-w-4xl">
              <h1 className="text-3xl font-extrabold leading-[1.18] tracking-tight text-[#111827] sm:text-4xl lg:text-[46px]">
                {blog.title}
              </h1>

              {blog.excerpt && (
                <p className="mt-4 max-w-3xl text-base leading-7 text-[#536B89] sm:text-lg sm:leading-8">
                  {blog.excerpt}
                </p>
              )}
            </div>

            {/* Author & Meta Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E5F0F2] pt-5 text-xs text-[#536B89] sm:text-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0CA6B7] text-xs font-bold text-white">
                  {authorName[0]}
                </span>
                <span className="font-semibold text-[#111827]">
                  {authorName}
                </span>
              </div>

              {blog.publishedAt && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={16} className="text-[#0CA6B7]" />
                  {formatDate(blog.publishedAt)}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <Clock size={16} className="text-[#0CA6B7]" />
                {blog.readTime || 1} min read
              </span>
            </div>

            {/* Featured Cover Image */}
            {blog.featuredImage && !imgHidden && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#F1FAFB] shadow-xl shadow-[#0CA6B7]/10 sm:rounded-3xl">
                <img
                  src={blog.featuredImage}
                  alt={blog.title}
                  className="h-[240px] w-full object-cover sm:h-[380px] lg:h-[460px]"
                  onError={() => setImgHidden(true)}
                />
              </div>
            )}
          </div>
        </section>

        {/* 2-Column Reading Body + Sticky Sidebar */}
        <section className="relative pb-14 pt-6 sm:pb-18">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-12 lg:px-8">
            {/* Left: Main Article Content */}
            <article className="min-w-0">
              <div className="whitespace-pre-wrap break-words text-[16px] leading-[1.9] text-[#334155] sm:text-[17px]">
                {blog.content || ""}
              </div>

              {/* Tags */}
              {Array.isArray(blog.tags) && blog.tags.length > 0 && (
                <div className="mt-10 border-t border-[#E5EAF0] pt-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#8493A7]">
                    Article Topics
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={`${tag}-${index}`}
                        className="rounded-full border border-[#D5EEF0] bg-[#F2FBFC] px-3.5 py-1.5 text-xs font-semibold text-[#0B7A87]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* External Reference */}
              {blog.externalUrl && (
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 sm:p-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8493A7]">
                      Source Reference
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#111827]">
                      View the original published article
                    </p>
                  </div>

                  <a
                    href={blog.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#BCE9EC] bg-white px-4 py-2 text-xs font-bold text-[#0CA6B7] transition hover:bg-[#0CA6B7] hover:text-white"
                  >
                    Read Original Article
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </article>

            {/* Right: Sticky Reader Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-24">
              {/* Article Info Card */}
              <div className="rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
                  Article Details
                </p>

                <dl className="mt-4 space-y-3 border-t border-[#E5EAF0] pt-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-[#8493A7]">
                      <User size={14} className="text-[#0CA6B7]" />
                      Author
                    </dt>
                    <dd className="font-bold text-[#111827]">{authorName}</dd>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-[#8493A7]">
                      <BookOpen size={14} className="text-[#0CA6B7]" />
                      Category
                    </dt>
                    <dd className="font-bold text-[#0B7A87]">{categoryName}</dd>
                  </div>

                  {blog.publishedAt && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="flex items-center gap-1.5 text-[#8493A7]">
                        <CalendarDays size={14} className="text-[#0CA6B7]" />
                        Published
                      </dt>
                      <dd className="font-semibold text-[#334155]">
                        {formatDate(blog.publishedAt)}
                      </dd>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-[#8493A7]">
                      <Clock size={14} className="text-[#0CA6B7]" />
                      Read Time
                    </dt>
                    <dd className="font-semibold text-[#334155]">
                      {blog.readTime || 1} min read
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE5ED] bg-white px-4 py-2.5 text-xs font-bold text-[#111827] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      Link Copied!
                    </>
                  ) : (
                    <>
                      <Share2 size={14} className="text-[#0CA6B7]" />
                      Copy Article Link
                    </>
                  )}
                </button>
              </div>

              {/* Dark Ocean-Teal TRAKKO HRMS Promo Card */}
              <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-5 shadow-lg shadow-slate-300/40">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-[#5EEAD4]">
                  <BookOpen size={12} />
                  TRAKKO HRMS
                </span>

                <h2 className="mt-3.5 text-lg font-extrabold leading-snug">
                  <span className="text-white" style={{ color: "#FFFFFF" }}>
                    Simplify Your HR Operations with TRAKKO
                  </span>
                </h2>

                <p className="mt-2 text-xs leading-5 text-[#B7D5D9]">
                  Manage employee information, attendance, payroll and workforce
                  operations from one smarter platform.
                </p>

                <Link
                  to="/book-a-demo"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B8C9] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#10B8C9]/25 transition hover:bg-[#0CA6B7]"
                >
                  Book a Free Demo
                  <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Bottom Closing CTA Banner */}
        <section className="px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl border border-[#CBEFF2] bg-gradient-to-r from-[#F0FBFC] via-white to-[#EAF9FA] p-7 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
                <BookOpen size={15} />
                TRAKKO Workforce Platform
              </span>
              <h2 className="mt-2.5 text-2xl font-extrabold text-[#111827] sm:text-3xl">
                Ready to Organize Your Workforce?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#536B89] sm:text-base">
                Explore more HR guides or schedule a live walkthrough of TRAKKO
                for your team.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5ED] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
              >
                <ArrowLeft size={16} />
                All Articles
              </Link>

              <Link
                to="/book-a-demo"
                className="primary-btn inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:bg-[#098C9B]"
              >
                Book a Demo
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default BlogDetail;