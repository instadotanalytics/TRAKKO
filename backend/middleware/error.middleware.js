// ======================================
// NOT FOUND MIDDLEWARE
// ======================================

const notFound = (req, res, next) => {
  const error = new Error(
    `Route not found: ${req.originalUrl}`
  );

  error.statusCode = 404;

  next(error);
};

// ======================================
// GLOBAL ERROR HANDLER
// ======================================

const errorHandler = (err, req, res, next) => {
  // If response has already started
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // ======================================
  // MONGOOSE VALIDATION ERROR
  // ======================================

  if (err.name === "ValidationError") {
    statusCode = 400;

    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  // ======================================
  // MONGOOSE CAST ERROR
  // ======================================

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID.";
  }

  // ======================================
  // DUPLICATE KEY ERROR
  // ======================================

  if (err.code === 11000) {
    statusCode = 409;

    const duplicateField = Object.keys(
      err.keyValue || {}
    )[0];

    message = duplicateField
      ? `${duplicateField} already exists.`
      : "This record already exists.";
  }

  // ======================================
  // JWT ERRORS
  // ======================================

  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid authentication token.";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Authentication token expired.";
  }

  // ======================================
  // MULTER ERRORS
  // ======================================

  if (err.name === "MulterError") {
    statusCode =
      err.code === "LIMIT_FILE_SIZE" ? 413 : 400;

    if (err.code === "LIMIT_FILE_SIZE") {
      message = "File size exceeds the allowed limit.";
    } else if (err.code === "LIMIT_FILE_COUNT") {
      message = "Too many files uploaded.";
    } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Unexpected file field.";
    } else {
      message = err.message;
    }
  }

  // ======================================
  // CUSTOM FILE VALIDATION ERRORS
  // ======================================

  if (
    err.message?.startsWith("Only JPG") ||
    err.message?.startsWith("Only JPEG")
  ) {
    statusCode = 400;
    message = err.message;
  }

  // ======================================
  // INVALID JSON ERROR
  // ======================================

  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    "body" in err
  ) {
    statusCode = 400;
    message = "Invalid JSON request body.";
  }

  // ======================================
  // REQUEST ENTITY TOO LARGE
  // ======================================

  if (err.type === "entity.too.large") {
    statusCode = 413;
    message = "Request payload is too large.";
  }

  // ======================================
  // CLOUDINARY ERRORS
  // ======================================

  if (
    err.http_code &&
    err.name?.toLowerCase().includes("cloudinary")
  ) {
    statusCode = 502;
    message = "Image service is temporarily unavailable.";
  }

  // ======================================
  // STATUS CODE VALIDATION
  // ======================================

  if (
    !Number.isInteger(statusCode) ||
    statusCode < 400 ||
    statusCode > 599
  ) {
    statusCode = 500;
  }

  // ======================================
  // SERVER LOGGING
  // ======================================

  if (process.env.NODE_ENV !== "production") {
    console.error("====================================");
    console.error("API ERROR");
    console.error("Message:", err.message);
    console.error("Status:", statusCode);
    console.error("Path:", req.originalUrl);
    console.error("Method:", req.method);
    console.error(err.stack);
    console.error("====================================");
  } else if (statusCode >= 500) {
    console.error(
      `[SERVER ERROR] ${req.method} ${req.originalUrl}:`,
      err.message
    );
  }

  // ======================================
  // FINAL RESPONSE
  // ======================================

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production"
      ? { stack: err.stack }
      : {}),
  });
};

// ======================================
// EXPORTS
// ======================================

module.exports = {
  notFound,
  errorHandler,
};