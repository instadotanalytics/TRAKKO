const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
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
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    profileImagePublicId: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["superadmin", "admin", "editor"],
      default: "admin",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    // OTP security fields
    otpHash: {
      type: String,
      default: null,
      select: false,
    },

    otpExpiresAt: {
      type: Date,
      default: null,
      select: false,
    },

    otpAttempts: {
      type: Number,
      default: 0,
      select: false,
    },

    otpResendAvailableAt: {
      type: Date,
      default: null,
      select: false,
    },

    otpLockedUntil: {
      type: Date,
      default: null,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

adminSchema.methods.toJSON = function () {
  const admin = this.toObject();

  delete admin.otpHash;
  delete admin.otpExpiresAt;
  delete admin.otpAttempts;
  delete admin.otpResendAvailableAt;
  delete admin.otpLockedUntil;

  return admin;
};

module.exports = mongoose.model("Admin", adminSchema);