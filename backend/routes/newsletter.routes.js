const express = require("express");
const router = express.Router();

const {
  subscribeNewsletter,
  getSubscribers,
  updateSubscriber,
  deleteSubscriber,
} = require("../controllers/newsletter.controller");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

// Public: Newsletter subscription
router.post("/", subscribeNewsletter);

// Protected: Admin newsletter management
router.get(
  "/",
  protect,
  authorize("superadmin", "admin"),
  getSubscribers
);

router.patch(
  "/:id",
  protect,
  authorize("superadmin", "admin"),
  updateSubscriber
);

router.delete(
  "/:id",
  protect,
  authorize("superadmin", "admin"),
  deleteSubscriber
);

module.exports = router;