const Contact = require("../models/Contact");
const DemoRequest = require("../models/DemoRequest");
const Blog = require("../models/Blog");
const Newsletter = require("../models/Newsletter");

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalContacts,
      newContacts,
      totalDemoRequests,
      pendingDemoRequests,
      totalBlogs,
      publishedBlogs,
      totalSubscribers,
      recentContacts,
      recentDemoRequests,
    ] = await Promise.all([
      Contact.countDocuments(),
      Contact.countDocuments({ status: "new" }),

      DemoRequest.countDocuments(),
      DemoRequest.countDocuments({ status: "new" }),

      Blog.countDocuments(),
      Blog.countDocuments({ status: "published" }),

      Newsletter.countDocuments({ isActive: true }),

      Contact.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email subject status createdAt"),

      DemoRequest.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email company status createdAt"),
    ]);

    res.status(200).json({
      success: true,
      message: "Dashboard statistics fetched successfully",
      data: {
        stats: {
          totalContacts,
          newContacts,
          totalDemoRequests,
          pendingDemoRequests,
          totalBlogs,
          publishedBlogs,
          totalSubscribers,
        },
        recentContacts,
        recentDemoRequests,
        dataType: "live",
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};