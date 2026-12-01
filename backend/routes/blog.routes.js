const express = require("express");

const router = express.Router();

const {
  createBlog,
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

// ======================================
// PUBLIC BLOG ROUTES
// ======================================

router.get("/", getPublicBlogs);

router.get("/slug/:slug", getPublicBlogBySlug);

// ======================================
// ADMIN BLOG ROUTES
// ======================================

router.get(
  "/admin",
  protect,
  authorize("superadmin", "admin"),
  getAdminBlogs
);

router.get(
  "/admin/:id",
  protect,
  authorize("superadmin", "admin"),
  getAdminBlogById
);

router.post(
  "/admin",
  protect,
  authorize("superadmin", "admin"),
  createBlog
);

router.put(
  "/admin/:id",
  protect,
  authorize("superadmin", "admin"),
  updateBlog
);

router.delete(
  "/admin/:id",
  protect,
  authorize("superadmin", "admin"),
  deleteBlog
);

module.exports = router;