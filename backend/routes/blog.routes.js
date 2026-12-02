const express = require("express");

const router = express.Router();

const {
  createBlog,
  uploadBlogImage,
  getPublicBlogs,
  getPublicBlogBySlug,
  getAdminBlogs,
  getAdminBlogById,
  updateBlog,
  deleteBlog,
} = require("../controllers/blog.controller");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

const upload = require("../middleware/upload.middleware");

// ======================================
// PUBLIC BLOG ROUTES
// ======================================

// Get all published blogs
router.get("/", getPublicBlogs);

// Get single published blog by slug
router.get("/slug/:slug", getPublicBlogBySlug);

// ======================================
// ADMIN BLOG ROUTES
// ======================================

// Get all admin blogs
router.get(
  "/admin",
  protect,
  authorize("superadmin", "admin"),
  getAdminBlogs
);

// Get single admin blog
router.get(
  "/admin/:id",
  protect,
  authorize("superadmin", "admin"),
  getAdminBlogById
);

// Upload blog featured image
router.post(
  "/admin/upload-image",
  protect,
  authorize("superadmin", "admin"),
  upload.single("image"),
  uploadBlogImage
);

// Create blog
router.post(
  "/admin",
  protect,
  authorize("superadmin", "admin"),
  createBlog
);

// Update blog
router.put(
  "/admin/:id",
  protect,
  authorize("superadmin", "admin"),
  updateBlog
);

// Delete blog
router.delete(
  "/admin/:id",
  protect,
  authorize("superadmin", "admin"),
  deleteBlog
);

module.exports = router;