const express = require("express");
const router = express.Router();

const {
  uploadMedia,
  getMedia,
  deleteMedia,
} = require("../controllers/media.controller");

const upload = require("../middleware/upload.middleware");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

router.use(
  protect,
  authorize("superadmin", "admin")
);

// Upload image
router.post(
  "/upload",
  upload.single("file"),
  uploadMedia
);

// Get media library
router.get("/", getMedia);

// Delete image
router.delete("/:id", deleteMedia);

module.exports = router;