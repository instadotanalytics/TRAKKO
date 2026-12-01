const Contact = require("../models/Contact");
const DemoRequest = require("../models/DemoRequest");
const Blog = require("../models/Blog");
const Newsletter = require("../models/Newsletter");

const getDashboardStats = async (req, res, next) => {
  try {
    // ======================================
    // FETCH ALL DASHBOARD STATISTICS
    // ======================================

    const [
      totalContacts,
      newContacts,
      inProgressContacts,
      resolvedContacts,

      totalDemoRequests,
      pendingDemoRequests,
      completedDemoRequests,

      totalBlogs,
      publishedBlogs,
      draftBlogs,

      totalSubscribers,

      recentContacts,
      recentDemoRequests,
      recentBlogs,
    ] = await Promise.all([

      // CONTACT STATISTICS
      Contact.countDocuments(),

      Contact.countDocuments({
        status: "new",
      }),

      Contact.countDocuments({
        status: "in-progress",
      }),

      Contact.countDocuments({
        status: "resolved",
      }),

      // DEMO REQUEST STATISTICS
      DemoRequest.countDocuments(),

      DemoRequest.countDocuments({
        status: "new",
      }),

      DemoRequest.countDocuments({
        status: "completed",
      }),

      // BLOG STATISTICS
      Blog.countDocuments(),

      Blog.countDocuments({
        status: "published",
      }),

      Blog.countDocuments({
        status: "draft",
      }),

      // NEWSLETTER STATISTICS
      Newsletter.countDocuments({
        isActive: true,
      }),

      // RECENT CONTACTS
      Contact.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email subject status createdAt"),

      // RECENT DEMO REQUESTS
      DemoRequest.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email company status createdAt"),

      // RECENT BLOGS
      Blog.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("title slug status createdAt publishedAt"),
    ]);

    // ======================================
    // DASHBOARD RESPONSE
    // ======================================

    return res.status(200).json({
      success: true,

      message: "Dashboard statistics fetched successfully",

      data: {
        stats: {
          // Contacts
          totalContacts,
          newContacts,
          inProgressContacts,
          resolvedContacts,

          // Demo Requests
          totalDemoRequests,
          pendingDemoRequests,
          completedDemoRequests,

          // Blogs
          totalBlogs,
          publishedBlogs,
          draftBlogs,

          // Newsletter
          totalSubscribers,
        },

        recentContacts,
        recentDemoRequests,
        recentBlogs,

        dataType: "live",
      },
    });

  } catch (error) {
    console.error(
      "Dashboard Statistics Error:",
      error.message
    );

    next(error);
  }
};

// ======================================
// EXPORT CONTROLLER
// ======================================

module.exports = {
  getDashboardStats,
};