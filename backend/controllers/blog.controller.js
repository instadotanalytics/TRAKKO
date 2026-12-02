const mongoose = require("mongoose");
const cloudinary = require("../config/cloudinary");

const Blog = require("../models/Blog");
const Category = require("../models/Category");

const asyncHandler = require("../utils/asyncHandler");
const generateSlug = require("../utils/generateSlug");

// ======================================
// HELPERS
// ======================================

const createError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const escapeRegex = (value = "") =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createUniqueSlug = async (value, excludeId = null) => {
  const baseSlug = generateSlug(value);

  if (!baseSlug) {
    throw createError("Unable to generate blog URL.");
  }

  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug };

    if (excludeId) {
      query._id = { $ne: excludeId };
    }

    const existingBlog = await Blog.findOne(query).select("_id");

    if (!existingBlog) return slug;

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
};

const calculateReadTime = (content) => {
  const words = String(content || "")
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
};

const validateCategory = async (categoryId) => {
  if (!categoryId) return null;

  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    throw createError("Invalid category ID.");
  }

  const category = await Category.findOne({
    _id: categoryId,
    isActive: true,
  }).select("_id");

  if (!category) {
    throw createError("Active category not found.", 404);
  }

  return category._id;
};

const validateExternalUrl = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Invalid protocol");
    }

    return parsedUrl.toString();
  } catch {
    throw createError("Please provide a valid external URL.");
  }
};

const normalizeArray = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => String(item).trim())
          .filter(Boolean);
      }
    } catch {
      return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [];
  }

  return [];
};

const parseBoolean = (value) =>
  value === true ||
  value === "true" ||
  value === 1 ||
  value === "1";

const deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });
  } catch (error) {
    console.error(
      "Cloudinary image deletion failed:",
      error.message
    );
  }
};

const populateBlog = (query) =>
  query
    .populate("category", "name slug")
    .populate("author", "name email");

// ======================================
// UPLOAD BLOG IMAGE
// ======================================

exports.uploadBlogImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please select an image to upload.",
    });
  }

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "trakko/blogs",
        resource_type: "image",
        transformation: [
          {
            quality: "auto",
            fetch_format: "auto",
          },
        ],
      },
      (error, uploadResult) => {
        if (error) return reject(error);
        resolve(uploadResult);
      }
    );

    stream.end(req.file.buffer);
  });

  res.status(201).json({
    success: true,
    message: "Blog image uploaded successfully.",
    data: {
      url: result.secure_url,
      publicId: result.public_id,
    },
  });
});

// ======================================
// CREATE BLOG
// ======================================

exports.createBlog = asyncHandler(async (req, res) => {
  const {
    title,
    slug,
    externalUrl,
    excerpt,
    content,
    featuredImage,
    featuredImagePublicId,
    category,
    tags,
    status,
    seoTitle,
    seoDescription,
    seoKeywords,
    isFeatured,
  } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof excerpt !== "string" ||
    !excerpt.trim() ||
    typeof content !== "string" ||
    !content.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title, excerpt and content are required.",
    });
  }

  if (excerpt.trim().length > 500) {
    return res.status(400).json({
      success: false,
      message: "Excerpt cannot exceed 500 characters.",
    });
  }

  if (status && !["draft", "published"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid blog status.",
    });
  }

  const blogCategory = await validateCategory(category);

  const blogSlug = await createUniqueSlug(slug || title);
  const validExternalUrl = validateExternalUrl(externalUrl);
  const blogStatus = status || "draft";

  const blog = await Blog.create({
    title: title.trim(),
    slug: blogSlug,
    externalUrl: validExternalUrl,
    excerpt: excerpt.trim(),
    content,
    featuredImage: featuredImage || "",
    featuredImagePublicId: featuredImagePublicId || "",
    category: blogCategory,
    tags: normalizeArray(tags),
    author: req.admin?._id || null,
    status: blogStatus,
    seoTitle: seoTitle || title.trim(),
    seoDescription: seoDescription || excerpt.trim(),
    seoKeywords: normalizeArray(seoKeywords),
    isFeatured: parseBoolean(isFeatured),
    publishedAt:
      blogStatus === "published" ? new Date() : null,
    readTime: calculateReadTime(content),
  });

  const populatedBlog = await populateBlog(
    Blog.findById(blog._id)
  );

  res.status(201).json({
    success: true,
    message: "Blog created successfully.",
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
    const safeSearch = escapeRegex(search);

    filter.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { excerpt: { $regex: safeSearch, $options: "i" } },
      { tags: { $in: [new RegExp(safeSearch, "i")] } },
    ];
  }

  if (category) {
    if (mongoose.Types.ObjectId.isValid(category)) {
      filter.category = category;
    } else {
      const categoryDoc = await Category.findOne({
        slug: category,
        isActive: true,
      }).select("_id");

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
      message: "Blog not found.",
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
    const safeSearch = escapeRegex(search);

    filter.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { excerpt: { $regex: safeSearch, $options: "i" } },
      { slug: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (["draft", "published"].includes(status)) {
    filter.status = status;
  }

  const [blogs, total, allTotal, published, drafts] =
    await Promise.all([
      populateBlog(
        Blog.find(filter)
          .sort({ updatedAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit)
      ),

      Blog.countDocuments(filter),
      Blog.countDocuments(),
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
        total: allTotal,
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
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid blog ID.",
    });
  }

  const blog = await populateBlog(
    Blog.findById(req.params.id)
  );

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found.",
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
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid blog ID.",
    });
  }

  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found.",
    });
  }

  const {
    title,
    slug,
    externalUrl,
    excerpt,
    content,
    featuredImage,
    featuredImagePublicId,
    category,
    tags,
    status,
    seoTitle,
    seoDescription,
    seoKeywords,
    isFeatured,
  } = req.body;

  // Save old image ID BEFORE changing it.
  const oldFeaturedImagePublicId =
    blog.featuredImagePublicId;

  // TITLE
  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Blog title cannot be empty.",
      });
    }

    blog.title = title.trim();
  }

  // SLUG
  if (slug !== undefined) {
    blog.slug = await createUniqueSlug(
      slug || blog.title,
      blog._id
    );
  } else if (title !== undefined) {
    blog.slug = await createUniqueSlug(
      blog.title,
      blog._id
    );
  }

  // EXTERNAL URL
  if (externalUrl !== undefined) {
    blog.externalUrl = validateExternalUrl(externalUrl);
  }

  // EXCERPT
  if (excerpt !== undefined) {
    if (
      typeof excerpt !== "string" ||
      !excerpt.trim() ||
      excerpt.trim().length > 500
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Excerpt is required and cannot exceed 500 characters.",
      });
    }

    blog.excerpt = excerpt.trim();
  }

  // CONTENT
  if (content !== undefined) {
    if (typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Blog content cannot be empty.",
      });
    }

    blog.content = content;
    blog.readTime = calculateReadTime(content);
  }

  // CATEGORY
  if (category !== undefined) {
    blog.category = await validateCategory(category);
  }

  // TAGS
  if (tags !== undefined) {
    blog.tags = normalizeArray(tags);
  }

  // SEO
  if (seoTitle !== undefined) {
    blog.seoTitle = seoTitle;
  }

  if (seoDescription !== undefined) {
    blog.seoDescription = seoDescription;
  }

  if (seoKeywords !== undefined) {
    blog.seoKeywords = normalizeArray(seoKeywords);
  }

  // FEATURED
  if (isFeatured !== undefined) {
    blog.isFeatured = parseBoolean(isFeatured);
  }

  // FEATURED IMAGE
  if (featuredImage !== undefined) {
    blog.featuredImage = featuredImage;
  }

  if (featuredImagePublicId !== undefined) {
    blog.featuredImagePublicId = featuredImagePublicId;
  }

  // STATUS
  if (status !== undefined) {
    if (!["draft", "published"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog status.",
      });
    }

    if (status === "published" && blog.status !== "published") {
      blog.publishedAt = new Date();
    }

    if (status === "draft") {
      blog.publishedAt = null;
    }

    blog.status = status;
  }

  // Save updated blog first.
  await blog.save();

  // Delete old Cloudinary image only after successful save.
  const newFeaturedImagePublicId =
    blog.featuredImagePublicId;

  if (
    oldFeaturedImagePublicId &&
    oldFeaturedImagePublicId !== newFeaturedImagePublicId
  ) {
    await deleteCloudinaryImage(oldFeaturedImagePublicId);
  }

  const updatedBlog = await populateBlog(
    Blog.findById(blog._id)
  );

  res.json({
    success: true,
    message: "Blog updated successfully.",
    data: {
      blog: updatedBlog,
    },
  });
});

// ======================================
// DELETE BLOG
// ======================================

exports.deleteBlog = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid blog ID.",
    });
  }

  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found.",
    });
  }

  const imagePublicId = blog.featuredImagePublicId;

  await blog.deleteOne();

  if (imagePublicId) {
    await deleteCloudinaryImage(imagePublicId);
  }

  res.json({
    success: true,
    message: "Blog deleted successfully.",
  });
});