const mongoose = require("mongoose");
const slugify = require("slugify");

const categorySchema = new mongoose.Schema(
  {
    // Category Name
    name: {
      type: String,
      required: [true, "Category name is required."],
      trim: true,
      unique: true,
      maxlength: [100, "Category name cannot exceed 100 characters."],
    },

    // URL Friendly Slug
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Category Description
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters."],
      default: "",
    },

    // Category Status
    isActive: {
      type: Boolean,
      default: true,
    },

    // Category SEO Title
    seoTitle: {
      type: String,
      trim: true,
      maxlength: 60,
      default: "",
    },

    // Category SEO Description
    seoDescription: {
      type: String,
      trim: true,
      maxlength: 160,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// ======================================
// GENERATE SLUG BEFORE VALIDATION
// ======================================

categorySchema.pre("validate", function () {
  if (this.isModified("name") && this.name) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
      trim: true,
    });
  }
});

// ======================================
// MODEL EXPORT
// ======================================

module.exports = mongoose.model("Category", categorySchema);