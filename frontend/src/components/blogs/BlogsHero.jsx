import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, BookOpen, X } from "lucide-react";

const quickTopics = ["HR", "Payroll", "Attendance", "Workforce"];

const scrollToArticles = () => {
  document
    .getElementById("latest-articles")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* ---------- Hero Illustration ---------- */

const HeroArt = () => (
  <svg viewBox="0 0 560 400" className="h-auto w-full" aria-hidden="true">
    <defs>
      <filter id="bh-shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow
          dx="0"
          dy="8"
          stdDeviation="9"
          floodColor="#0CA6B7"
          floodOpacity="0.2"
        />
      </filter>

      <linearGradient id="bh-photo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2B6C9B" />
        <stop offset="1" stopColor="#7DB4DA" />
      </linearGradient>
    </defs>

    <path
      d="M110 372 C60 250 170 80 350 62 S560 120 540 330 C520 392 300 402 110 372Z"
      fill="#DFF5F8"
    />

    <g stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round">
      <path d="M150 96 l-14 -10" />
      <path d="M168 84 l-6 -16" />
      <path d="M190 80 v-14" />
    </g>

    {/* Laptop */}
    <rect x="170" y="70" width="310" height="204" rx="11" fill="#1F2A37" />
    <rect x="178" y="78" width="294" height="188" rx="5" fill="#fff" />

    <rect x="190" y="88" width="15" height="15" rx="3.5" fill="#0CA6B7" />
    <text
      x="197.5"
      y="99.5"
      textAnchor="middle"
      fontSize="10"
      fontWeight="800"
      fill="#fff"
    >
      T
    </text>

    <text x="211" y="100" fontSize="9" fontWeight="700" fill="#111827">
      TRAKKO <tspan fill="#0CA6B7">Blog</tspan>
    </text>

    <rect x="392" y="92" width="26" height="4" rx="2" fill="#CBD5E1" />
    <rect x="424" y="90" width="34" height="9" rx="4.5" fill="#0CA6B7" />

    <rect x="190" y="114" width="172" height="92" rx="6" fill="url(#bh-photo)" />

    {[222, 258, 296, 332].map((x, i) => (
      <g key={x}>
        <circle
          cx={x - 6 + (i % 2) * 4}
          cy="148"
          r="9"
          fill={["#F2C7A5", "#E9B58D", "#F2C7A5", "#D9A27B"][i]}
        />
        <path
          d={`M${x - 20} 206 c0 -22 8 -32 14 -32 s14 10 14 32z`}
          fill={["#E8F1FA", "#F4F7FB", "#CFE3F5", "#9CC5E8"][i]}
        />
      </g>
    ))}

    <rect x="374" y="116" width="78" height="5" rx="2.5" fill="#1E5A86" />

    {[130, 139, 148].map((y, i) => (
      <rect
        key={y}
        x="374"
        y={y}
        width={74 - i * 12}
        height="4"
        rx="2"
        fill="#D7DEE8"
      />
    ))}

    <rect x="374" y="164" width="52" height="4" rx="2" fill="#2F80ED" />

    {[174, 182, 190].map((y) => (
      <rect
        key={y}
        x="374"
        y={y}
        width="70"
        height="3.5"
        rx="1.7"
        fill="#E2E8F0"
      />
    ))}

    <rect x="190" y="216" width="84" height="6" rx="3" fill="#1E5A86" />

    {[228, 237].map((y, i) => (
      <rect
        key={y}
        x="190"
        y={y}
        width={160 - i * 30}
        height="4"
        rx="2"
        fill="#E2E8F0"
      />
    ))}

    <rect x="386" y="214" width="64" height="40" rx="5" fill="url(#bh-photo)" />

    {/* Laptop base */}
    <path
      d="M150 274 H502 L494 288 Q492 292 486 292 H166 Q160 292 158 288Z"
      fill="#C9D2DD"
    />
    <rect x="285" y="274" width="80" height="5" rx="2.5" fill="#AEB9C7" />

    {/* Plant */}
    <g>
      {[[-52, "#3E9B53"], [-22, "#56B368"], [8, "#2F8A47"], [38, "#4CAF62"]].map(
        ([angle, color]) => (
          <path
            key={angle}
            transform={`rotate(${angle} 130 304)`}
            d="M130 304 C108 272 108 228 130 196 C152 228 152 272 130 304Z"
            fill={color}
          />
        )
      )}

      <path d="M104 298 H156 L149 356 H111Z" fill="#fff" stroke="#E2E8F0" />
      <ellipse cx="130" cy="298" rx="26" ry="5" fill="#F1F5F9" stroke="#E2E8F0" />
    </g>

    {/* Books and mug */}
    <rect x="452" y="358" width="104" height="16" rx="3" fill="#0CA6B7" />
    <rect x="444" y="374" width="104" height="14" rx="3" fill="#fff" stroke="#E2E8F0" />
    <rect x="470" y="302" width="50" height="56" rx="7" fill="#fff" stroke="#E2E8F0" />

    <path
      d="M520 316 c18 0 18 28 0 28"
      fill="none"
      stroke="#E2E8F0"
      strokeWidth="6"
      strokeLinecap="round"
    />

    <rect x="485" y="314" width="20" height="20" rx="5" fill="#0CA6B7" />

    <text
      x="495"
      y="329"
      textAnchor="middle"
      fontSize="13"
      fontWeight="800"
      fill="#fff"
    >
      T
    </text>

    <text
      x="495"
      y="349"
      textAnchor="middle"
      fontSize="7.5"
      fontWeight="700"
      fill="#111827"
    >
      TRAKKO
    </text>

    {/* Floating tiles */}
    <g className="bh-float">
      <rect x="296" y="14" width="58" height="58" rx="14" fill="#fff" filter="url(#bh-shadow)" />
      <rect x="309" y="46" width="7" height="12" rx="1.5" fill="#0CA6B7" />
      <rect x="320" y="40" width="7" height="18" rx="1.5" fill="#0CA6B7" />
      <rect x="331" y="32" width="7" height="26" rx="1.5" fill="#0CA6B7" />
      <path
        d="M308 38 L319 29 L326 34 L341 23"
        fill="none"
        stroke="#0CA6B7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M333 22 h9 v9"
        fill="none"
        stroke="#0CA6B7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      <rect
        x="503"
        y="146"
        width="34"
        height="30"
        rx="6"
        fill="none"
        stroke="#0CA6B7"
        strokeWidth="3"
      />
      <path d="M503 155 h34" stroke="#0CA6B7" strokeWidth="3" />
      <path d="M510 142 v6 M530 142 v6" stroke="#0CA6B7" strokeWidth="3" strokeLinecap="round" />

      {[[510, 162], [520, 162], [530, 162], [510, 170], [520, 170]].map(
        ([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#0CA6B7" />
        )
      )}
    </g>
  </svg>
);

/* ---------- Blogs Hero ---------- */

const BlogsHero = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("q") || "";
  const [inputValue, setInputValue] = useState(searchTerm);

  useEffect(() => {
    setInputValue(searchTerm);
  }, [searchTerm]);

  const updateSearch = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("q", value.trim());
    } else {
      params.delete("q");
    }

    params.delete("page");
    setSearchParams(params);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSearch(inputValue);
    scrollToArticles();
  };

  const handleTopicClick = (topic) => {
    const isSame = searchTerm.toLowerCase() === topic.toLowerCase();
    const nextValue = isSame ? "" : topic;

    setInputValue(nextValue);
    updateSearch(nextValue);
    scrollToArticles();
  };

  const clearSearch = () => {
    setInputValue("");
    updateSearch("");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F6FCFD] to-[#E3F6F8]">
      <style>{`
        @keyframes bh-float {
          from { transform: translateY(0); }
          to { transform: translateY(-8px); }
        }

        .bh-float {
          animation: bh-float 4s ease-in-out infinite alternate;
        }

        @media (prefers-reduced-motion: reduce) {
          .bh-float { animation: none; }
        }
      `}</style>

      <div className="relative mx-auto grid w-full max-w-[1300px] items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8 lg:py-14">
        {/* Left Content */}
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0B7A87] shadow-sm sm:text-sm">
            <BookOpen size={15} />
            TRAKKO Insights
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#111827] sm:text-4xl lg:text-[44px]">
            Insights for a{" "}
            <span className="text-[#0CA6B7]">
              Smarter Workforce
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#536B89] sm:text-base">
            Explore articles, ideas and practical guides about HR management,
            payroll, employee attendance and workforce technology.
          </p>

          {/* Search */}
          <form onSubmit={handleSubmit} className="mt-6 max-w-xl">
            <div className="flex items-center gap-2 rounded-2xl border border-[#DCE5ED] bg-white p-1.5 shadow-[0_14px_34px_-16px_rgba(12,166,183,0.28)] transition-all focus-within:border-[#0CA6B7] focus-within:ring-4 focus-within:ring-[#0CA6B7]/10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                <Search size={18} />
              </div>

              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#111827] outline-none placeholder:text-[#8493A7] sm:text-base"
              />

              {inputValue && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8493A7] transition hover:bg-[#F7FAFC] hover:text-[#111827]"
                >
                  <X size={16} />
                </button>
              )}

              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#0CA6B7] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#098B99] sm:text-sm"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Topics */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#8493A7]">
              Popular topics:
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? "border border-[#0CA6B7] bg-[#0CA6B7] text-white shadow-sm"
                      : "border border-[#CBEFF2] bg-white/80 text-[#536B89] hover:border-[#0CA6B7] hover:text-[#0CA6B7]"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Illustration */}
        <div className="mx-auto w-full max-w-md min-w-0 lg:max-w-none">
          <HeroArt />
        </div>
      </div>
    </section>
  );
};

export default BlogsHero;