const mongoose = require("mongoose");

const demoRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    industry: {
      type: String,
      required: true,
      trim: true,
    },

    employees: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: String,
      default: "",
    },

    time: {
      type: String,
      default: "",
    },

    message: {
      type: String,
      default: "",
      maxlength: 5000,
    },

    status: {
      type: String,
      enum: [
        "new",
        "contacted",
        "scheduled",
        "completed",
        "cancelled",
      ],
      default: "new",
    },

    adminNotes: {
      type: String,
      default: "",
    },

    source: {
      type: String,
      default: "website",
    },

    ipAddress: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "DemoRequest",
  demoRequestSchema
);