const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");
const { sendAdminOTP } = require("../services/email.service");

const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

const hashOTP = (otp) => {
  return crypto
    .createHash("sha256")
    .update(otp)
    .digest("hex");
};

// SEND OTP
exports.sendOTP = async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const admin = await Admin.findOne({ email }).select(
      "+otpHash +otpExpiresAt +otpAttempts +otpResendAvailableAt +otpLockedUntil"
    );

    // Avoid revealing whether an email is registered.
    if (!admin || !admin.isActive) {
      return res.status(200).json({
        success: true,
        message:
          "If this email is registered and active, an OTP will be sent.",
      });
    }

    const now = new Date();

    if (
      admin.otpLockedUntil &&
      admin.otpLockedUntil > now
    ) {
      return res.status(429).json({
        success: false,
        message: "Too many attempts. Please try again later.",
      });
    }

    if (
      admin.otpResendAvailableAt &&
      admin.otpResendAvailableAt > now
    ) {
      return res.status(429).json({
        success: false,
        message: "Please wait before requesting another OTP.",
      });
    }

    const otp = generateOTP();

    admin.otpHash = hashOTP(otp);
    admin.otpExpiresAt = new Date(
      Date.now() + 5 * 60 * 1000
    );

    admin.otpAttempts = 0;

    admin.otpResendAvailableAt = new Date(
      Date.now() + 60 * 1000
    );

    await admin.save();

    try {
      await sendAdminOTP(admin.email, otp);
    } catch (emailError) {
      admin.otpHash = null;
      admin.otpExpiresAt = null;
      admin.otpAttempts = 0;
      admin.otpResendAvailableAt = null;

      await admin.save();

      throw emailError;
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully. Please check your email.",
    });

  } catch (error) {
    console.error("Send OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send OTP. Please try again later.",
    });
  }
};

// VERIFY OTP
exports.verifyOTP = async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    const otp = String(req.body.otp || "").trim();

    if (
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address.",
      });
    }

    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 6-digit OTP.",
      });
    }

    const admin = await Admin.findOne({ email }).select(
      "+otpHash +otpExpiresAt +otpAttempts +otpLockedUntil"
    );

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired OTP.",
      });
    }

    const now = new Date();

    if (
      admin.otpLockedUntil &&
      admin.otpLockedUntil > now
    ) {
      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Try again later.",
      });
    }

    if (
      !admin.otpHash ||
      !admin.otpExpiresAt ||
      admin.otpExpiresAt < now
    ) {
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new OTP.",
      });
    }

    if (admin.otpAttempts >= 5) {
      admin.otpHash = null;
      admin.otpExpiresAt = null;
      admin.otpLockedUntil = new Date(
        Date.now() + 15 * 60 * 1000
      );

      await admin.save();

      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Try again later.",
      });
    }

    const submittedHash = hashOTP(otp);

    const isValid = crypto.timingSafeEqual(
      Buffer.from(admin.otpHash, "hex"),
      Buffer.from(submittedHash, "hex")
    );

    if (!isValid) {
      admin.otpAttempts += 1;

      if (admin.otpAttempts >= 5) {
        admin.otpHash = null;
        admin.otpExpiresAt = null;
        admin.otpLockedUntil = new Date(
          Date.now() + 15 * 60 * 1000
        );
      }

      await admin.save();

      return res.status(400).json({
        success: false,
        message: "Incorrect OTP.",
      });
    }

    // Clear OTP immediately after successful verification.
    admin.otpHash = null;
    admin.otpExpiresAt = null;
    admin.otpAttempts = 0;
    admin.otpResendAvailableAt = null;
    admin.otpLockedUntil = null;
    admin.lastLogin = new Date();

    await admin.save();

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
      }
    );

    return res.status(200).json({
      success: true,
      message: "Admin login successful.",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
        profileImage: admin.profileImage,
        role: admin.role,
      },
    });

  } catch (error) {
    console.error("Verify OTP Error:", error);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed.",
    });
  }
};

// GET LOGGED-IN ADMIN
exports.getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    data: req.admin,
  });
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;

    if (name !== undefined && !String(name).trim()) {
      return res.status(400).json({
        success: false,
        message: "Name cannot be empty.",
      });
    }

    req.admin.name =
      name !== undefined ? String(name).trim() : req.admin.name;

    req.admin.phone =
      phone !== undefined ? String(phone).trim() : req.admin.phone;

    await req.admin.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: req.admin,
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile.",
    });
  }
};