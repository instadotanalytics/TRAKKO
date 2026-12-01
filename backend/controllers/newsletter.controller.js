const Newsletter = require("../models/Newsletter");

// Public: Subscribe to newsletter
exports.subscribeNewsletter = async (req, res, next) => {
  try {
    const email = req.body.email?.trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email address is required.",
      });
    }

    const existingSubscriber = await Newsletter.findOne({ email });

    if (existingSubscriber) {
      if (existingSubscriber.isActive) {
        return res.status(200).json({
          success: true,
          message: "You are already subscribed to our newsletter.",
        });
      }

      existingSubscriber.isActive = true;
      existingSubscriber.subscribedAt = new Date();
      existingSubscriber.unsubscribedAt = null;

      await existingSubscriber.save();

      return res.status(200).json({
        success: true,
        message: "You have successfully subscribed again.",
      });
    }

    await Newsletter.create({
      email,
      isActive: true,
      source: req.body.source || "website",
    });

    return res.status(201).json({
      success: true,
      message: "Thank you for subscribing to our newsletter!",
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get all subscribers
exports.getSubscribers = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 20)
    );

    const search = req.query.search?.trim() || "";
    const status = req.query.status || "";

    const filter = {};

    if (search) {
      filter.email = { $regex: search, $options: "i" };
    }

    if (status === "active") {
      filter.isActive = true;
    }

    if (status === "inactive") {
      filter.isActive = false;
    }

    const [subscribers, total, activeCount, inactiveCount] =
      await Promise.all([
        Newsletter.find(filter)
          .sort({ createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit)
          .lean(),

        Newsletter.countDocuments(filter),
        Newsletter.countDocuments({ isActive: true }),
        Newsletter.countDocuments({ isActive: false }),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        subscribers,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
        stats: {
          total: activeCount + inactiveCount,
          active: activeCount,
          inactive: inactiveCount,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Update subscriber
exports.updateSubscriber = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "A valid isActive value is required.",
      });
    }

    const subscriber = await Newsletter.findById(id);

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: "Subscriber not found.",
      });
    }

    subscriber.isActive = isActive;
    subscriber.unsubscribedAt = isActive ? null : new Date();

    if (isActive) {
      subscriber.subscribedAt = new Date();
    }

    await subscriber.save();

    return res.status(200).json({
      success: true,
      message: "Subscriber updated successfully.",
      data: { subscriber },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Delete subscriber
exports.deleteSubscriber = async (req, res, next) => {
  try {
    const subscriber = await Newsletter.findByIdAndDelete(
      req.params.id
    );

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: "Subscriber not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Subscriber deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};