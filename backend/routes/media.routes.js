const express = require("express");
const router = express.Router();

// ======================================
// CONTROLLERS
// ======================================

const {
  uploadMedia,
  getMedia,
  deleteMedia,
} = require("../controllers/media.controller");

// ======================================
// MIDDLEWARE
// ======================================

const upload = require("../middleware/upload.middleware");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

// ======================================
// ADMIN AUTHENTICATION
// ======================================

router.use(
  protect,
  authorize("superadmin", "admin")
);

// ======================================
// UPLOAD MEDIA
// POST /api/admin/media/upload
// ======================================

router.post(
  "/upload",
  upload.single("file"),
  uploadMedia
);

// ======================================
// GET MEDIA
// GET /api/admin/media
// ======================================

router.get("/", getMedia);

// ======================================
// DELETE MEDIA
// DELETE /api/admin/media/:id
// ======================================

router.delete("/:id", deleteMedia);

// ======================================
// EXPORT ROUTER
// ======================================

module.exports = router;