const DemoRequest = require("../models/DemoRequest");
const asyncHandler = require("../utils/asyncHandler");

const allowedStatuses = [
  "new",
  "contacted",
  "scheduled",
  "completed",
  "cancelled",
];

// Public: Create demo request
const createDemoRequest = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    company,
    employees,
    message,
  } = req.body;

  if (!name || !email || !phone || !company) {
    return res.status(400).json({
      success: false,
      message: "Name, email, phone and company are required.",
    });
  }

  const demoRequest = await DemoRequest.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    company: company.trim(),
    employees: employees || "",
    message: message?.trim() || "",
    status: "new",
    source: "website",
    ipAddress: req.ip,
  });

  res.status(201).json({
    success: true,
    message: "Demo request submitted successfully.",
    data: {
      demoRequestId: demoRequest._id,
    },
  });
});

// Admin: Get all demo requests
const getDemoRequests = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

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
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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

// Admin: Get one request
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

// Admin: Update request
const updateDemoRequest = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid demo request status.",
    });
  }

  const update = {};

  if (status) update.status = status;
  if (adminNotes !== undefined) update.adminNotes = adminNotes;

  const request = await DemoRequest.findByIdAndUpdate(
    req.params.id,
    { $set: update },
    { new: true, runValidators: true }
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

// Admin: Delete request
const deleteDemoRequest = asyncHandler(async (req, res) => {
  const request = await DemoRequest.findByIdAndDelete(req.params.id);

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