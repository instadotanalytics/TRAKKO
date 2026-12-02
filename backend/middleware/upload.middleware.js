const multer = require("multer");

// ======================================
// STORAGE
// ======================================

const storage = multer.memoryStorage();

// ======================================
// ALLOWED IMAGE TYPES
// ======================================

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

// ======================================
// FILE FILTER
// ======================================

const fileFilter = (req, file, callback) => {
  if (!allowedTypes.includes(file.mimetype)) {
    const error = new Error(
      "Only JPG, JPEG, PNG, WEBP and GIF images are allowed."
    );

    error.statusCode = 400;

    return callback(error);
  }

  callback(null, true);
};

// ======================================
// FILE SIZE LIMIT
// ======================================

const configuredSize = Number(process.env.MAX_FILE_SIZE);

const maxFileSize =
  Number.isFinite(configuredSize) && configuredSize > 0
    ? configuredSize
    : 5 * 1024 * 1024;

// ======================================
// MULTER CONFIGURATION
// ======================================

const upload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize: maxFileSize,
    files: 1,
    fields: 20,
  },
});

module.exports = upload;