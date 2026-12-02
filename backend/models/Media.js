const mongoose = require("mongoose");

// ======================================
// MEDIA SCHEMA
// ======================================

const mediaSchema = new mongoose.Schema(
  {
    // Original image name
    name: {
      type: String,
      required: [true, "Media name is required."],
      trim: true,
      maxlength: 255,
    },

    // Cloudinary secure URL
    url: {
      type: String,
      required: [true, "Media URL is required."],
      trim: true,
    },

    // Cloudinary public ID
    publicId: {
      type: String,
      required: [true, "Cloudinary public ID is required."],
      unique: true,
      trim: true,
    },

    // Image format
    format: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
    },

    // Cloudinary resource type
    resourceType: {
      type: String,
      enum: ["image"],
      default: "image",
    },

    // File size in bytes
    size: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Image width
    width: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Image height
    height: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Uploaded by admin
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// ======================================
// INDEXES
// ======================================

mediaSchema.index({ createdAt: -1 });
mediaSchema.index({ name: 1 });

// ======================================
// MODEL EXPORT
// ======================================

module.exports = mongoose.model("Media", mediaSchema);