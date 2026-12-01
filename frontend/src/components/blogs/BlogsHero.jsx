import { Search, BookOpen } from "lucide-react";

const BlogsHero = ({ searchTerm, setSearchTerm }) => {
  return (
    <section className="bg-[#F7FAFC]">
      <div className="container-custom py-20 md:py-24 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 text-[#0CA6B7] rounded-full text-sm font-semibold">
          <BookOpen size={16} />
          TRAKKO Insights
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mt-6 leading-tight">
          Insights for a{" "}
          <span className="text-[#0CA6B7]">Smarter Workforce</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-[#536B89] leading-8 mt-6">
          Explore articles, ideas and practical guides about HR management,
          payroll, employee attendance and workforce technology.
        </p>

        <div className="max-w-xl mx-auto mt-9 relative">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#536B89]"
            size={21}
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-white border border-[#E5EAF0] rounded-xl py-4 pl-14 pr-5 outline-none focus:border-[#0CA6B7] shadow-sm"
          />
        </div>
      </div>
    </section>
  );
};

export default BlogsHero;