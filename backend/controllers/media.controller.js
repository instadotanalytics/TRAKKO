const cloudinary = require("../config/cloudinary");
const Media = require("../models/Media");

// Upload image
exports.uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image to upload.",
      });
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "trakko/media",
          resource_type: "image",
        },
        (error, uploadedResult) => {
          if (error) return reject(error);
          resolve(uploadedResult);
        }
      );

      stream.end(req.file.buffer);
    });

    try {
      const media = await Media.create({
        name: req.file.originalname,
        url: result.secure_url,
        publicId: result.public_id,
        format: result.format,
        resourceType: result.resource_type,
        size: result.bytes,
        width: result.width,
        height: result.height,
        uploadedBy: req.admin?._id,
      });

      return res.status(201).json({
        success: true,
        message: "Image uploaded successfully.",
        data: { media },
      });
    } catch (databaseError) {
      // Avoid leaving an orphaned Cloudinary image
      await cloudinary.uploader.destroy(result.public_id).catch(() => {});

      throw databaseError;
    }
  } catch (error) {
    next(error);
  }
};

// Get all media
exports.getMedia = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);

    const limit = Math.min(
      100,
      Math.max(1, Number(req.query.limit) || 24)
    );

    const search = req.query.search?.trim() || "";

    const filter = {};

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    const [media, total] = await Promise.all([
      Media.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Media.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        media,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete media
exports.deleteMedia = async (req, res, next) => {
  try {
    const media = await Media.findById(req.params.id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found.",
      });
    }

    // Delete Cloudinary asset first
    const result = await cloudinary.uploader.destroy(
      media.publicId,
      {
        resource_type: media.resourceType || "image",
      }
    );

    if (
      result.result !== "ok" &&
      result.result !== "not found"
    ) {
      return res.status(502).json({
        success: false,
        message: "Cloudinary could not delete the image.",
      });
    }

    // Delete MongoDB record only after Cloudinary succeeds
    await Media.findByIdAndDelete(media._id);

    return res.status(200).json({
      success: true,
      message: "Media deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};