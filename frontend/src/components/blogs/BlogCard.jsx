import { useState } from "react";
import { Link } from "react-router-dom";
import { Image as ImageIcon, Clock } from "lucide-react";

const BlogCard = ({ blog }) => {
  const [imageError, setImageError] = useState(false);

  const image = blog.featuredImage || blog.image || "";
  const category =
    blog.category?.name || blog.categoryName || "General";

  const readTime = blog.readTime || 2;
  const blogUrl = `/blogs/${blog.slug}`;

  return (
    <Link
      to={blogUrl}
      title={blog.title}
      className="group block min-w-0 bg-white"
    >
      {/* Featured Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F1F7F8]">
        {image && !imageError ? (
          <img
            src={image}
            alt={blog.title || "Blog featured image"}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#0CA6B7]">
            <ImageIcon size={48} strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Blog Information */}
      <div className="pt-5">
        {/* Category */}
        <span className="inline-flex items-center rounded-full bg-[#E5F6F8] px-4 py-1.5 text-sm font-medium text-[#0CA6B7]">
          {category}
        </span>

        {/* Title */}
        <h3 className="mt-4 line-clamp-2 min-h-[56px] text-lg font-bold leading-[1.5] text-[#111827] transition-colors duration-300 group-hover:text-[#0CA6B7] sm:text-xl">
          {blog.title}
        </h3>

      
      </div>
    </Link>
  );
};

export default BlogCard;