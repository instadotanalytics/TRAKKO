require("dotenv").config();

const mongoose = require("mongoose");
const Admin = require("./models/Admin");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const email = String(process.argv[2] || "")
      .trim()
      .toLowerCase();

    const name = String(process.argv[3] || "TRAKKO Administrator")
      .trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error(
        "Usage: node createAdmin.js admin@gmail.com \"Admin Name\""
      );
    }

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log("Admin already exists:", email);
      return;
    }

    await Admin.create({
      name,
      email,
      role: "superadmin",
      isActive: true,
    });

    console.log("Admin created successfully:", email);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();