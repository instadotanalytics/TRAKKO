const mongoose = require("mongoose");

const Blog = require("../models/Blog");
const Category = require("../models/Category");

const asyncHandler = require("../utils/asyncHandler");
const generateSlug = require("../utils/generateSlug");

// ======================================
// GENERATE UNIQUE SLUG
// ======================================

const createUniqueSlug = async (title, excludeId = null) => {
  const baseSlug = generateSlug(title);

  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug };

    if (excludeId) {
      query._id = { $ne: excludeId };
    }

    const existingBlog = await Blog.findOne(query);

    if (!existingBlog) break;

    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
};

// ======================================
// CALCULATE READ TIME
// ======================================

const calculateReadTime = (content) => {
  const words = String(content || "")
    .replace(/<[^>]*>/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
};

// ======================================
// VALIDATE CATEGORY
// ======================================

const validateCategory = async (categoryId) => {
  if (!categoryId) return null;

  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    const error = new Error("Invalid category ID");
    error.statusCode = 400;
    throw error;
  }

  const category = await Category.findById(categoryId);

  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = 404;
    throw error;
  }

  return category._id;
};

// ======================================
// CREATE BLOG
// ======================================

exports.createBlog = asyncHandler(async (req, res) => {
  const {
    title,
    excerpt,
    content,
    featuredImage,
    featuredImagePublicId,
    category,
    tags,
    status,
    seoTitle,
    seoDescription,
    isFeatured,
  } = req.body;

  if (!title || !excerpt || !content) {
    return res.status(400).json({
      success: false,
      message: "Title, excerpt and content are required",
    });
  }

  const blogCategory = await validateCategory(category);

  const slug = await createUniqueSlug(title);

  const blogStatus = status === "published"
    ? "published"
    : "draft";

  const blog = await Blog.create({
    title,
    slug,
    excerpt,
    content,
    featuredImage: featuredImage || "",
    featuredImagePublicId: featuredImagePublicId || "",
    category: blogCategory,
    tags: Array.isArray(tags) ? tags : [],
    author: req.admin?._id || null,
    status: blogStatus,
    seoTitle: seoTitle || title,
    seoDescription: seoDescription || excerpt,
    isFeatured: Boolean(isFeatured),
    publishedAt:
      blogStatus === "published" ? new Date() : null,
    readTime: calculateReadTime(content),
  });

  const populatedBlog = await Blog.findById(blog._id)
    .populate("category", "name slug")
    .populate("author", "name email");

  res.status(201).json({
    success: true,
    message: "Blog created successfully",
    data: {
      blog: populatedBlog,
    },
  });
});

// ======================================
// GET PUBLIC BLOGS
// ======================================

exports.getPublicBlogs = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number(req.query.limit) || 9)
  );

  const search = req.query.search?.trim() || "";
  const category = req.query.category || "";

  const filter = {
    status: "published",
  };

  if (search) {
    filter.$text = { $search: search };
  }

  if (category) {
    if (mongoose.Types.ObjectId.isValid(category)) {
      filter.category = category;
    } else {
      const categoryDoc = await Category.findOne({
        slug: category,
      });

      if (!categoryDoc) {
        return res.json({
          success: true,
          data: {
            blogs: [],
            pagination: {
              page,
              limit,
              total: 0,
              totalPages: 0,
            },
          },
        });
      }

      filter.category = categoryDoc._id;
    }
  }

  const [blogs, total] = await Promise.all([
    Blog.find(filter)
      .populate("category", "name slug")
      .populate("author", "name")
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Blog.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: {
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
});

// ======================================
// GET SINGLE PUBLIC BLOG
// ======================================

exports.getPublicBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({
    slug: req.params.slug,
    status: "published",
  })
    .populate("category", "name slug")
    .populate("author", "name");

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found",
    });
  }

  res.json({
    success: true,
    data: {
      blog,
    },
  });
});

// ======================================
// GET ALL ADMIN BLOGS
// ======================================

exports.getAdminBlogs = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number(req.query.limit) || 10)
  );

  const search = req.query.search?.trim() || "";
  const status = req.query.status || "";

  const filter = {};

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { excerpt: { $regex: search, $options: "i" } },
      { slug: { $regex: search, $options: "i" } },
    ];
  }

  if (["draft", "published"].includes(status)) {
    filter.status = status;
  }

  const [blogs, total, published, drafts] = await Promise.all([
    Blog.find(filter)
      .populate("category", "name slug")
      .populate("author", "name email")
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    Blog.countDocuments(filter),

    Blog.countDocuments({ status: "published" }),

    Blog.countDocuments({ status: "draft" }),
  ]);

  res.json({
    success: true,
    data: {
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      stats: {
        total: await Blog.countDocuments(),
        published,
        drafts,
      },
    },
  });
});

// ======================================
// GET SINGLE ADMIN BLOG
// ======================================

exports.getAdminBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id)
    .populate("category", "name slug")
    .populate("author", "name email");

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found",
    });
  }

  res.json({
    success: true,
    data: {
      blog,
    },
  });
});

// ======================================
// UPDATE BLOG
// ======================================

exports.updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found",
    });
  }

  const {
    title,
    excerpt,
    content,
    featuredImage,
    featuredImagePublicId,
    category,
    tags,
    status,
    seoTitle,
    seoDescription,
    isFeatured,
  } = req.body;

  if (title !== undefined) {
    if (!String(title).trim()) {
      return res.status(400).json({
        success: false,
        message: "Blog title cannot be empty",
      });
    }

    blog.title = title;
    blog.slug = await createUniqueSlug(title, blog._id);
  }

  if (excerpt !== undefined) blog.excerpt = excerpt;
  if (content !== undefined) blog.content = content;

  if (featuredImage !== undefined) {
    blog.featuredImage = featuredImage;
  }

  if (featuredImagePublicId !== undefined) {
    blog.featuredImagePublicId = featuredImagePublicId;
  }

  if (category !== undefined) {
    blog.category = await validateCategory(category);
  }

  if (tags !== undefined) {
    blog.tags = Array.isArray(tags) ? tags : [];
  }

  if (seoTitle !== undefined) blog.seoTitle = seoTitle;
  if (seoDescription !== undefined) {
    blog.seoDescription = seoDescription;
  }

  if (isFeatured !== undefined) {
    blog.isFeatured = Boolean(isFeatured);
  }

  if (status !== undefined) {
    if (!["draft", "published"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog status",
      });
    }

    if (status === "published" && blog.status !== "published") {
      blog.publishedAt = new Date();
    }

    blog.status = status;
  }

  if (content !== undefined) {
    blog.readTime = calculateReadTime(content);
  }

  await blog.save();

  const updatedBlog = await Blog.findById(blog._id)
    .populate("category", "name slug")
    .populate("author", "name email");

  res.json({
    success: true,
    message: "Blog updated successfully",
    data: {
      blog: updatedBlog,
    },
  });
});

// ======================================
// DELETE BLOG
// ======================================

exports.deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found",
    });
  }

  await blog.deleteOne();

  res.json({
    success: true,
    message: "Blog deleted successfully",
  });
});