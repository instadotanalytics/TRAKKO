const mongoose = require("mongoose");

const cloudinary = require("../config/cloudinary");
const Media = require("../models/Media");

// ======================================
// REGEX ESCAPE
// ======================================

const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// ======================================
// UPLOAD MEDIA
// ======================================

exports.uploadMedia = async (req, res, next) => {
  let uploadedPublicId = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image to upload.",
      });
    }

    // Upload image to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "trakko/media",
          resource_type: "image",
          quality: "auto",
          fetch_format: "auto",
        },
        (error, uploadedResult) => {
          if (error) {
            return reject(error);
          }

          resolve(uploadedResult);
        }
      );

      stream.end(req.file.buffer);
    });

    uploadedPublicId = result.public_id;

    // Save media details in MongoDB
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
      data: {
        media,
      },
    });
  } catch (error) {
    // Remove Cloudinary image if MongoDB save fails
    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(
          uploadedPublicId,
          {
            resource_type: "image",
          }
        );
      } catch (cleanupError) {
        console.error(
          "Cloudinary cleanup error:",
          cleanupError.message
        );
      }
    }

    next(error);
  }
};

// ======================================
// GET ALL MEDIA
// ======================================

exports.getMedia = async (req, res, next) => {
  try {
    const page = Math.max(
      1,
      Number.parseInt(req.query.page, 10) || 1
    );

    const limit = Math.min(
      100,
      Math.max(
        1,
        Number.parseInt(req.query.limit, 10) || 24
      )
    );

    const search = String(req.query.search || "").trim();

    const filter = {};

    if (search) {
      filter.name = {
        $regex: escapeRegex(search),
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

// ======================================
// DELETE MEDIA
// ======================================

exports.deleteMedia = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid media ID.",
      });
    }

    const media = await Media.findById(id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found.",
      });
    }

    // Delete image from Cloudinary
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

    // Delete MongoDB record
    await Media.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Media deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};