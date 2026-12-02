<<<<<<< HEAD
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
=======
import { useEffect, useState } from "react";
import { BookOpen, Search } from "lucide-react";

// Keep these names in sync with the category names used in your blog data
const topics = [
  "HR Management",
  "Attendance",
  "Employee Engagement",
  "Workforce Productivity",
];

const scrollToArticles = () =>
  document.getElementById("latest-articles")?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ---------- Illustration (pure SVG, no images) ---------- */

const HeroArt = () => (
  <svg viewBox="0 0 560 400" className="h-auto w-full" aria-hidden="true">
    <defs>
      <filter id="bh-shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0CA6B7" floodOpacity="0.2" />
      </filter>
      <linearGradient id="bh-photo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2B6C9B" />
        <stop offset="1" stopColor="#7DB4DA" />
      </linearGradient>
    </defs>

    {/* soft backdrop */}
    <path d="M110 372 C 60 250, 170 80, 350 62 S 560 120 540 330 C 520 392, 300 402, 110 372Z" fill="#DFF5F8" />

    {/* sparkle strokes */}
    <g stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round">
      <path d="M150 96 l-14 -10" />
      <path d="M168 84 l-6 -16" />
      <path d="M190 80 v-14" />
    </g>

    {/* laptop */}
    <rect x="170" y="70" width="310" height="204" rx="11" fill="#1F2A37" />
    <rect x="178" y="78" width="294" height="188" rx="5" fill="#fff" />
    <rect x="190" y="88" width="15" height="15" rx="3.5" fill="#0CA6B7" />
    <text x="197.5" y="99.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">T</text>
    <text x="211" y="100" fontSize="9" fontWeight="700" fill="#111827">TRAKKO <tspan fill="#0CA6B7">Blog</tspan></text>
    <rect x="392" y="92" width="26" height="4" rx="2" fill="#CBD5E1" />
    <rect x="424" y="90" width="34" height="9" rx="4.5" fill="#0CA6B7" />

    <rect x="190" y="114" width="172" height="92" rx="6" fill="url(#bh-photo)" />
    {[222, 258, 296, 332].map((x, i) => (
      <g key={x}>
        <circle cx={x - 6 + (i % 2) * 4} cy="148" r="9" fill={["#F2C7A5", "#E9B58D", "#F2C7A5", "#D9A27B"][i]} />
        <path d={`M${x - 20} 206 c0 -22 8 -32 14 -32 s14 10 14 32z`} fill={["#E8F1FA", "#F4F7FB", "#CFE3F5", "#9CC5E8"][i]} />
      </g>
    ))}
    <rect x="374" y="116" width="78" height="5" rx="2.5" fill="#1E5A86" />
    {[130, 139, 148].map((y, i) => (
      <rect key={y} x="374" y={y} width={74 - i * 12} height="4" rx="2" fill="#D7DEE8" />
    ))}
    <rect x="374" y="164" width="52" height="4" rx="2" fill="#2F80ED" />
    {[174, 182, 190].map((y) => (
      <rect key={y} x="374" y={y} width="70" height="3.5" rx="1.7" fill="#E2E8F0" />
    ))}
    <rect x="190" y="216" width="84" height="6" rx="3" fill="#1E5A86" />
    {[228, 237].map((y, i) => (
      <rect key={y} x="190" y={y} width={160 - i * 30} height="4" rx="2" fill="#E2E8F0" />
    ))}
    <rect x="386" y="214" width="64" height="40" rx="5" fill="url(#bh-photo)" />

    {/* laptop base */}
    <path d="M150 274 H502 L494 288 Q492 292 486 292 H166 Q160 292 158 288Z" fill="#C9D2DD" />
    <rect x="285" y="274" width="80" height="5" rx="2.5" fill="#AEB9C7" />

    {/* plant */}
    <g>
      {[[-52, "#3E9B53"], [-22, "#56B368"], [8, "#2F8A47"], [38, "#4CAF62"]].map(([a, c]) => (
        <path
          key={a}
          transform={`rotate(${a} 130 304)`}
          d="M130 304 C 108 272, 108 228, 130 196 C 152 228, 152 272, 130 304Z"
          fill={c}
        />
      ))}
      <path d="M104 298 H156 L149 356 H111Z" fill="#fff" stroke="#E2E8F0" />
      <ellipse cx="130" cy="298" rx="26" ry="5" fill="#F1F5F9" stroke="#E2E8F0" />
    </g>

    {/* books and mug */}
    <rect x="452" y="358" width="104" height="16" rx="3" fill="#0CA6B7" />
    <rect x="444" y="374" width="104" height="14" rx="3" fill="#fff" stroke="#E2E8F0" />
    <rect x="470" y="302" width="50" height="56" rx="7" fill="#fff" stroke="#E2E8F0" />
    <path d="M520 316 c18 0 18 28 0 28" fill="none" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
    <rect x="485" y="314" width="20" height="20" rx="5" fill="#0CA6B7" />
    <text x="495" y="329" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">T</text>
    <text x="495" y="349" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#111827">TRAKKO</text>

    {/* floating tiles */}
    <g className="bh-float">
      <rect x="296" y="14" width="58" height="58" rx="14" fill="#fff" filter="url(#bh-shadow)" />
      <rect x="309" y="46" width="7" height="12" rx="1.5" fill="#0CA6B7" />
      <rect x="320" y="40" width="7" height="18" rx="1.5" fill="#0CA6B7" />
      <rect x="331" y="32" width="7" height="26" rx="1.5" fill="#0CA6B7" />
      <path d="M308 38 L319 29 L326 34 L341 23" fill="none" stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M333 22 h9 v9" fill="none" stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g className="bh-float" style={{ animationDelay: "-1.3s" }}>
      <rect x="440" y="36" width="58" height="58" rx="14" fill="#fff" filter="url(#bh-shadow)" />
      <circle cx="469" cy="56" r="7" fill="#2DAFC2" />
      <path d="M455 80 c0 -10 6 -15 14 -15 s14 5 14 15z" fill="#2DAFC2" />
      <circle cx="456" cy="60" r="5" fill="#7FD3DE" />
      <circle cx="482" cy="60" r="5" fill="#7FD3DE" />
    </g>
    <g className="bh-float" style={{ animationDelay: "-2.4s" }}>
      <rect x="492" y="132" width="56" height="56" rx="14" fill="#fff" filter="url(#bh-shadow)" />
      <rect x="503" y="146" width="34" height="30" rx="6" fill="none" stroke="#0CA6B7" strokeWidth="3" />
      <path d="M503 155 h34" stroke="#0CA6B7" strokeWidth="3" />
      <path d="M510 142 v6 M530 142 v6" stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round" />
      {[[510, 162], [520, 162], [530, 162], [510, 170], [520, 170]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#0CA6B7" />
      ))}
    </g>
  </svg>
);

/* ---------- Hero ---------- */

// Optional props from the parent page:
//   searchTerm / onSearchChange  -> shared search state with <BlogGrid />
//   onTopicSelect                -> sets the active category for <BlogGrid />
const BlogsHero = ({ searchTerm, onSearchChange, onTopicSelect }) => {
  const [value, setValue] = useState(searchTerm ?? "");

  useEffect(() => {
    if (searchTerm !== undefined) setValue(searchTerm);
  }, [searchTerm]);

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearchChange?.(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchChange?.(value);
    scrollToArticles();
  };

  const handleTopic = (topic) => {
    onTopicSelect?.(topic);
    scrollToArticles();
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F6FCFD] to-[#E3F6F8]">
      <style>{`
        @keyframes bh-float{from{transform:translateY(0)}to{transform:translateY(-8px)}}
        .bh-float{animation:bh-float 4s ease-in-out infinite alternate}
        @media (prefers-reduced-motion: reduce){.bh-float{animation:none}}
      `}</style>

      <div className="relative mx-auto grid w-full max-w-[1300px] items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8 lg:py-14">
        {/* Left */}
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0B7A87] sm:text-sm">
            <BookOpen size={15} />
            TRAKKO Blog
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F1B2D] sm:text-4xl lg:text-[44px]">
            Insights, Trends &amp; Best Practices for{" "}
            <span className="text-[#0CA6B7]">Workforce Management</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#536B89] sm:text-base">
            Explore expert articles, HR trends, productivity tips and workforce management insights to build a more
            efficient and engaged workplace.
          </p>

         

          <div className="mt-5 flex flex-wrap items-center gap-2">
           
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => handleTopic(topic)}
                className="rounded-full border border-[#CBEFF2] bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#0F3D47] transition-colors hover:border-[#0CA6B7] hover:text-[#0CA6B7] sm:text-[13px]"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="mx-auto w-full max-w-md min-w-0 lg:max-w-none">
          <HeroArt />
>>>>>>> 7fa02f0 (all right)
        </div>
      </div>
    </section>
  );
};

export default BlogsHero;