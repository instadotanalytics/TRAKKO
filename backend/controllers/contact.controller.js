const Contact = require("../models/Contact");
const asyncHandler = require("../utils/asyncHandler");
const { sendEmail } = require("../services/email.service");

// Create Contact
const createContact = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    company,
    subject,
    message,
  } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required.",
    });
  }

  const contact = await Contact.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone?.trim() || "",
    company: company?.trim() || "",
    subject: subject?.trim() || "General Enquiry",
    message: message.trim(),
    status: "new",
    source: "website",
    ipAddress: req.ip,
  });

  // Notify admin without blocking the successful submission.
  if (process.env.ADMIN_NOTIFICATION_EMAIL) {
    sendEmail({
      to: process.env.ADMIN_NOTIFICATION_EMAIL,
      subject: "New TRAKKO Website Enquiry",
      html: `
        <h2>New Contact Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Phone:</strong> ${escapeHTML(phone || "Not provided")}</p>
        <p><strong>Company:</strong> ${escapeHTML(company || "Not provided")}</p>
        <p><strong>Subject:</strong> ${escapeHTML(subject || "General Enquiry")}</p>
        <p><strong>Message:</strong> ${escapeHTML(message)}</p>
      `,
    }).catch((error) => {
      console.error("Contact notification email failed:", error.message);
    });
  }

  res.status(201).json({
    success: true,
    message: "Your enquiry has been submitted successfully.",
    data: {
      contactId: contact._id,
    },
  });
});

// Get All Contacts (Admin)
const getContacts = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  const search = String(req.query.search || "").trim();
  const status = String(req.query.status || "").trim();

  const filter = {};

  if (status) {
    filter.status = status;
  }

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { name: { $regex: escapedSearch, $options: "i" } },
      { email: { $regex: escapedSearch, $options: "i" } },
      { company: { $regex: escapedSearch, $options: "i" } },
      { subject: { $regex: escapedSearch, $options: "i" } },
    ];
  }

  const [contacts, total] = await Promise.all([
    Contact.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    Contact.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      contacts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
});

// Get Single Contact (Admin)
const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return res.status(404).json({
      success: false,
      message: "Contact enquiry not found.",
    });
  }

  res.status(200).json({
    success: true,
    data: { contact },
  });
});

// Update Contact Status (Admin)
const updateContact = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;

  const allowedStatuses = [
    "new",
    "in-progress",
    "resolved",
    "closed",
  ];

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid contact status.",
    });
  }

  const update = {};

  if (status) update.status = status;
  if (adminNotes !== undefined) update.adminNotes = adminNotes;

  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { $set: update },
    { new: true, runValidators: true }
  );

  if (!contact) {
    return res.status(404).json({
      success: false,
      message: "Contact enquiry not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Contact enquiry updated successfully.",
    data: { contact },
  });
});

// Delete Contact (Admin)
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);

  if (!contact) {
    return res.status(404).json({
      success: false,
      message: "Contact enquiry not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Contact enquiry deleted successfully.",
  });
});

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

module.exports = {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
};