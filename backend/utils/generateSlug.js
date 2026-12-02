const slugify = require("slugify");

const generateSlug = (text) => {
  const slug = slugify(String(text || ""), {
    lower: true,
    strict: true,
    trim: true,
    replacement: "-",
  });

  return slug;
};

module.exports = generateSlug;