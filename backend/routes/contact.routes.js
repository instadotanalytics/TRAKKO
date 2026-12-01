const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
} = require("../controllers/contact.controller");

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

// Public website form
router.post("/", createContact);

// Admin-only routes
router.use(protect);
router.use(authorize("superadmin", "admin"));

router.get("/", getContacts);
router.get("/:id", getContactById);
router.patch("/:id", updateContact);
router.delete("/:id", deleteContact);

module.exports = router;