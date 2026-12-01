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

const app = express();

// ======================================
// DATABASE CONNECTION
// ======================================

connectDB();

// ======================================
// SECURITY MIDDLEWARE
// ======================================

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL
      ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
      : "http://localhost:5173",
    credentials: true,
  })
);

// ======================================
// REQUEST BODY MIDDLEWARE
// ======================================

app.use(express.json({ limit: "1mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  })
);

// ======================================
// GENERAL API RATE LIMITING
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
    environment: process.env.NODE_ENV,
  });
});

// ======================================
// ADMIN MEDIA LIBRARY ROUTES
// ======================================

app.use(
  "/api/admin/media",
  require("./routes/media.routes")
);

// ======================================
// ADMIN DASHBOARD ROUTES
// ======================================

app.use(
  "/api/admin/dashboard",
  require("./routes/dashboard.routes")
);

// ======================================
// ADMIN AUTHENTICATION ROUTES
// ======================================

app.use(
  "/api/admin",
  require("./routes/admin.routes")
);

// ======================================
// BLOG MANAGEMENT ROUTES
// ======================================

app.use(
  "/api/blogs",
  require("./routes/blog.routes")
);

// ======================================
// CATEGORY ROUTES
// ======================================

app.use(
  "/api/categories",
  require("./routes/category.routes")
);

// ======================================
// CONTACT ROUTES
// ======================================

app.use(
  "/api/contact",
  require("./routes/contact.routes")
);

// ======================================
// DEMO REQUEST ROUTES
// ======================================

app.use(
  "/api/demo",
  require("./routes/demo.routes")
);

// ======================================
// NEWSLETTER ROUTES
// ======================================

app.use(
  "/api/newsletter",
  require("./routes/newsletter.routes")
);

// ======================================
// ERROR HANDLING
// ======================================

app.use(notFound);

app.use(errorHandler);

// ======================================
// START SERVER
// ======================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("------------------------------------");
  console.log("TRAKKO BACKEND SERVER STARTED");
  console.log(`PORT: ${PORT}`);
  console.log(`ENVIRONMENT: ${process.env.NODE_ENV}`);
  console.log("------------------------------------");
});