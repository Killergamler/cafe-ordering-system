require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");

    // Delete all users first
    await User.deleteMany({});
    console.log("Cleared users");

    // Create fresh admin
    await User.create({
      name: "Cafe Admin",
      email: "admin@cafe.com",
      password: "admin123",
      role: "admin"
    });

    console.log("Admin created: admin@cafe.com / admin123");
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
})();
