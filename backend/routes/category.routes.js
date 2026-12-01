const express = require("express");
const router = express.Router();

const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

const { protect, authorize } = require("../middleware/auth.middleware");

// ======================================
// PUBLIC ROUTES
// ======================================

// Get all categories
router.get("/", getCategories);

// Get single category
router.get("/:id", getCategoryById);

// ======================================
// ADMIN ROUTES
// ======================================

// Create category
router.post(
  "/",
  protect,
  authorize("superadmin", "admin"),
  createCategory
);

// Update category
router.put(
  "/:id",
  protect,
  authorize("superadmin", "admin"),
  updateCategory
);

// Delete category
router.delete(
  "/:id",
  protect,
  authorize("superadmin", "admin"),
  deleteCategory
);

module.exports = router;