import { blogs } from "../../data/blogs";
import BlogCard from "./BlogCard";
import { SearchX } from "lucide-react";

const BlogGrid = ({ activeCategory, searchTerm }) => {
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
    <section className="pb-20">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-[#111827]">
            Latest Articles
          </h2>

          <span className="text-sm text-[#536B89]">
            {filteredBlogs.length} Articles
          </span>
        </div>

        {filteredBlogs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-[#E5EAF0] rounded-2xl">
            <SearchX className="mx-auto text-[#0CA6B7]" size={45} />

            <h3 className="text-xl font-bold text-[#111827] mt-5">
              No Articles Found
            </h3>

            <p className="text-[#536B89] mt-2">
              Try searching with another keyword or category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogGrid;