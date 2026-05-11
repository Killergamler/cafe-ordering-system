const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const ADMIN_EMAIL = "admin@cafe.com";
const ADMIN_PASSWORD = "admin123";
const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

async function createOrUpdateAdmin() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured");
  }

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const plainPassword = ADMIN_PASSWORD;

  await mongoose.connect(process.env.MONGO_URI);

  const hashedPassword = await bcrypt.hash(plainPassword, SALT_ROUNDS);
  const existingAdmin = await User.findOne({ email });

  if (existingAdmin) {
    existingAdmin.name = "Cafe Admin";
    existingAdmin.password = hashedPassword;
    existingAdmin.role = "admin";
    await existingAdmin.save();
    console.log("Admin updated");
  } else {
    await User.create({
      name: "Cafe Admin",
      email,
      password: hashedPassword,
      role: "admin"
    });
    console.log("Admin created");
  }

  console.log("Login Credentials:");
  console.log("Email:", email);
  console.log("Password:", plainPassword);
}

(async () => {
  try {
    await createOrUpdateAdmin();
    process.exitCode = 0;
  } catch (error) {
    console.error("Failed to create/update admin:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
