import { blogCategories } from "../../data/blogs";

const BlogCategories = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {blogCategories.map((category) => (
        <button
          key={category}
          type="button"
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
  );
};

export default BlogCategories;