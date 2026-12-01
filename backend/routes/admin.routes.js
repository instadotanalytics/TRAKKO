const express = require("express");
const router = express.Router();

const {
  sendOTP,
  verifyOTP,
  getMe,
  updateProfile,
} = require("../controllers/admin.controller");

const { protect } = require("../middleware/auth.middleware");

const {
  loginLimiter,
} = require("../middleware/rateLimit.middleware");

// Public authentication
router.post("/send-otp", loginLimiter, sendOTP);
router.post("/verify-otp", loginLimiter, verifyOTP);

// Protected routes
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);

module.exports = router;