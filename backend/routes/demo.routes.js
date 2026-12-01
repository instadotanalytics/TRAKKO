const express = require("express");
const router = express.Router();

const {
  createDemoRequest,
  getDemoRequests,
  getDemoRequestById,
  updateDemoRequest,
  deleteDemoRequest,
} = require("../controllers/demo.controller");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

// Public form submission
router.post("/", createDemoRequest);

// Admin-only routes
router.use(protect);
router.use(authorize("superadmin", "admin"));

router.get("/", getDemoRequests);
router.get("/:id", getDemoRequestById);
router.patch("/:id", updateDemoRequest);
router.delete("/:id", deleteDemoRequest);

module.exports = router;