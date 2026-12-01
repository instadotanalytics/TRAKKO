import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <article className="group bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden hover:shadow-xl transition duration-300">
      <Link to={`/blogs/${blog.slug}`} className="block overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          loading="lazy"
          className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
        />
      </Link>

      <div className="p-6">
        <span className="inline-block bg-cyan-50 text-[#0CA6B7] text-xs font-semibold px-3 py-1.5 rounded-full">
          {blog.category}
        </span>

        <Link to={`/blogs/${blog.slug}`}>
          <h2 className="text-xl font-bold text-[#111827] mt-4 leading-7 group-hover:text-[#0CA6B7] transition">
            {blog.title}
          </h2>
        </Link>

        <p className="text-[#536B89] text-sm leading-7 mt-3">
          {blog.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#536B89] mt-5">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} />
            {blog.date}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {blog.readTime}
          </span>
        </div>

        <div className="border-t border-[#E5EAF0] mt-5 pt-5 flex justify-between items-center">
          <span className="text-sm font-medium text-[#536B89]">
            {blog.author}
          </span>

          <Link
            to={`/blogs/${blog.slug}`}
            className="text-[#0CA6B7] font-semibold text-sm inline-flex items-center gap-2"
          >
            Read More <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;