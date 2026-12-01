const DemoRequest = require("../models/DemoRequest");
const asyncHandler = require("../utils/asyncHandler");

const allowedStatuses = [
  "new",
  "contacted",
  "scheduled",
  "completed",
  "cancelled",
];

// ======================================
// PUBLIC: CREATE DEMO REQUEST
// ======================================

const createDemoRequest = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    company,
    industry,
    employees,
    date,
    time,
    message,
  } = req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !company?.trim() ||
    !industry ||
    !employees
  ) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all required fields.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
  }

  const demoRequest = await DemoRequest.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    company: company.trim(),
    industry,
    employees,
    date: date || "",
    time: time || "",
    message: message?.trim() || "",
    status: "new",
    source: "website",
    ipAddress: req.ip,
  });

  console.log(
    "New Demo Request Saved:",
    demoRequest._id
  );

  return res.status(201).json({
    success: true,
    message:
      "Your demo request has been submitted successfully. Our team will contact you soon.",
    data: {
      demoRequestId: demoRequest._id,
    },
  });
});

// ======================================
// ADMIN: GET ALL DEMO REQUESTS
// ======================================

const getDemoRequests = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);

  const limit = Math.min(
    100,
    Math.max(1, Number(req.query.limit) || 10)
  );

  const search = String(req.query.search || "").trim();
  const status = String(req.query.status || "").trim();

  const filter = {};

  if (status) {
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid demo request status.",
      });
    }

    filter.status = status;
  }

  if (search) {
    const escapedSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.$or = [
      { name: { $regex: escapedSearch, $options: "i" } },
      { email: { $regex: escapedSearch, $options: "i" } },
      { company: { $regex: escapedSearch, $options: "i" } },
      { phone: { $regex: escapedSearch, $options: "i" } },
    ];
  }

  const [requests, total] = await Promise.all([
    DemoRequest.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    DemoRequest.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      requests,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
});

// ======================================
// ADMIN: GET SINGLE DEMO REQUEST
// ======================================

const getDemoRequestById = asyncHandler(async (req, res) => {
  const request = await DemoRequest.findById(req.params.id);

  if (!request) {
    return res.status(404).json({
      success: false,
      message: "Demo request not found.",
    });
  }

  res.status(200).json({
    success: true,
    data: { request },
  });
});

// ======================================
// ADMIN: UPDATE DEMO REQUEST
// ======================================

const updateDemoRequest = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid demo request status.",
    });
  }

  const update = {};

  if (status) {
    update.status = status;
  }

  if (adminNotes !== undefined) {
    update.adminNotes = adminNotes;
  }

  const request = await DemoRequest.findByIdAndUpdate(
    req.params.id,
    { $set: update },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!request) {
    return res.status(404).json({
      success: false,
      message: "Demo request not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Demo request updated successfully.",
    data: { request },
  });
});

// ======================================
// ADMIN: DELETE DEMO REQUEST
// ======================================

const deleteDemoRequest = asyncHandler(async (req, res) => {
  const request = await DemoRequest.findByIdAndDelete(
    req.params.id
  );

  if (!request) {
    return res.status(404).json({
      success: false,
      message: "Demo request not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Demo request deleted successfully.",
  });
});

module.exports = {
  createDemoRequest,
  getDemoRequests,
  getDemoRequestById,
  updateDemoRequest,
  deleteDemoRequest,
};