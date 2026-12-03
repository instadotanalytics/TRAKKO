const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const {
  notFound,
  errorHandler,
} = require("./middleware/error.middleware");

const {
  verifyEmailConnection,
} = require("./services/email.service");

const app = express();

// ======================================
// TRUST PROXY (RENDER CONFIGURATION)
// ======================================

app.set("trust proxy", 1);

// ======================================
// SECURITY MIDDLEWARE
// ======================================

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL
      ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
      : "https://trakko-lv07.onrender.com",
    credentials: true,
  })
);

// ======================================
// BODY PARSER
// ======================================

app.use(express.json({ limit: "1mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  })
);

// ======================================
// RATE LIMITING
// ======================================

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// ======================================
// HEALTH CHECK
// ======================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TRAKKO API is running.",
    environment: process.env.NODE_ENV || "development",
  });
});

// ======================================
// ADMIN ROUTES
// ======================================

app.use("/api/admin/media", require("./routes/media.routes"));

app.use("/api/admin/dashboard", require("./routes/dashboard.routes"));

app.use("/api/admin", require("./routes/admin.routes"));

// ======================================
// PUBLIC API ROUTES
// ======================================

app.use("/api/blogs", require("./routes/blog.routes"));

app.use("/api/categories", require("./routes/category.routes"));

app.use("/api/contact", require("./routes/contact.routes"));

app.use("/api/demo", require("./routes/demo.routes"));

app.use("/api/newsletter", require("./routes/newsletter.routes"));

// ======================================
// ERROR HANDLING
// ======================================

app.use(notFound);

app.use(errorHandler);

// ======================================
// START SERVER
// ======================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // 1. Connect MongoDB
    console.log("Connecting to MongoDB...");

    await connectDB();

    console.log("MongoDB connected successfully.");

    // 2. Start Express server
    const server = app.listen(PORT, () => {
      console.log("------------------------------------");
      console.log("TRAKKO BACKEND SERVER STARTED");
      console.log(`PORT: ${PORT}`);
      console.log(
        `ENVIRONMENT: ${process.env.NODE_ENV || "development"}`
      );
      console.log("------------------------------------");
    });

    // 3. Verify Email Service
    try {
      console.log("Checking email service configuration...");

      await verifyEmailConnection();

      console.log("Email service check completed.");
    } catch (emailError) {
      console.error(
        "EMAIL SERVICE ERROR:",
        emailError.message
      );
    }

    // 4. Handle server errors
    server.on("error", (error) => {
      console.error("Server error:", error.message);
      process.exit(1);
    });

  } catch (error) {
    console.error("------------------------------------");
    console.error("TRAKKO BACKEND STARTUP FAILED");
    console.error(error.message);
    console.error("------------------------------------");

    process.exit(1);
  }
};

// ======================================
// RUN SERVER
// ======================================

startServer();