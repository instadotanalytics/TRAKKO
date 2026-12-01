const slugify = require("slugify");

const generateSlug = (text) => {
  return slugify(String(text || ""), {
    lower: true,
    strict: true,
    trim: true,
  });
};

module.exports = generateSlug;