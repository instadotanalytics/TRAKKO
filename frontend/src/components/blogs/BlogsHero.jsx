import { Search, BookOpen, X } from "lucide-react";

const quickTopics = ["HR", "Payroll", "Attendance", "Workforce"];

const BlogsHero = ({ searchTerm = "", setSearchTerm }) => {
  const handleTopicClick = (topic) => {
    if (!setSearchTerm) return;
    const isSame = searchTerm.toLowerCase() === topic.toLowerCase();
    setSearchTerm(isSame ? "" : topic);
  };

  return (
    <section className="relative overflow-x-hidden bg-[#F7FAFC] py-10 sm:py-12 lg:py-14">
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:22px_22px] opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#0CA6B7]/10 blur-3xl sm:h-80 sm:w-80"
      />

      <div className="container-custom relative z-10 text-center">
        {/* Eyebrow Pill */}
        <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] shadow-2xs sm:text-sm">
          <BookOpen size={15} className="shrink-0" />
          TRAKKO Insights
        </span>

        {/* Editorial Headline */}
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
          Insights for a{" "}
          <span className="relative inline-block max-w-full text-[#0CA6B7]">
            Smarter Workforce
            <svg
              viewBox="0 0 260 12"
              className="mt-0.5 h-2.5 w-full"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 8.5C75 2.5 180 1.5 257 6.5"
                stroke="#0CA6B7"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-6 text-[#536B89] sm:mt-4 sm:text-base sm:leading-7">
          Explore articles, ideas and practical guides about HR management,
          payroll, employee attendance and workforce technology.
        </p>

        {/* Elevated Search Dock */}
        <div className="mx-auto mt-6 max-w-xl sm:mt-7">
          <div className="flex items-center gap-2 rounded-2xl border border-[#DCE5ED] bg-white p-1.5 shadow-[0_14px_34px_-16px_rgba(12,166,183,0.28)] transition-all focus-within:border-[#0CA6B7] focus-within:ring-4 focus-within:ring-[#0CA6B7]/10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
              <Search size={18} />
            </div>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm?.(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#111827] placeholder:text-[#8493A7] outline-none sm:text-base"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm?.("")}
                aria-label="Clear search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8493A7] transition hover:bg-[#F7FAFC] hover:text-[#111827]"
              >
                <X size={16} />
              </button>
            )}

            <span className="hidden shrink-0 rounded-xl bg-[#0CA6B7] px-4 py-2 text-xs font-semibold text-white sm:inline-flex">
              Search
            </span>
          </div>

          {/* Interactive Quick-Topic Filter Chips */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-[#8493A7]">
              Topics:
            </span>
            {quickTopics.map((topic) => {
              const isSelected =
                searchTerm.trim().toLowerCase() === topic.toLowerCase();

              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleTopicClick(topic)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? "bg-[#0CA6B7] text-white shadow-xs shadow-[#0CA6B7]/25"
                      : "border border-[#E5EAF0] bg-white text-[#536B89] hover:border-[#0CA6B7]/45 hover:text-[#0CA6B7]"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogsHero;