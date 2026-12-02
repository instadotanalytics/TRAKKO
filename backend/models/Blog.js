const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"],
      trim: true,
      maxlength: 200,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    externalUrl: {
      type: String,
      trim: true,
      default: "",
    },

    excerpt: {
      type: String,
      required: [true, "Blog excerpt is required"],
      trim: true,
      maxlength: 500,
    },

    content: {
      type: String,
      required: [true, "Blog content is required"],
    },

    featuredImage: {
      type: String,
      default: "",
    },

    featuredImagePublicId: {
      type: String,
      default: "",
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    seoTitle: {
      type: String,
      trim: true,
      maxlength: 70,
      default: "",
    },

    seoDescription: {
      type: String,
      trim: true,
      maxlength: 170,
      default: "",
    },

    seoKeywords: {
      type: [String],
      default: [],
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    readTime: {
      type: Number,
      default: 1,
      min: 1,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Search index
blogSchema.index({
  title: "text",
  excerpt: "text",
  content: "text",
});

blogSchema.index({
  status: 1,
  publishedAt: -1,
});

blogSchema.index({
  category: 1,
  status: 1,
});

module.exports = mongoose.model("Blog", blogSchema);