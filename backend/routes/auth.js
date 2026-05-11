const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { verify, isAdmin } = require("../middleware/auth");

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  };
}

function isDuplicateKeyError(error) {
  return error && error.code === 11000;
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const normalizedEmail = normalizeEmail(email);
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password,
      role: "customer"
    });

    return res.status(201).json({
      message: "Registered successfully",
      user: sanitizeUser(user)
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return res.status(409).json({ message: "Email already registered" });
    }

    return res.status(500).json({ message: "Unable to register user" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const normalizedEmail = normalizeEmail(email);
    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Server configuration error" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to login" });
  }
});

// Admin: create staff account
router.post("/create-staff", verify, isAdmin, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const normalizedEmail = normalizeEmail(email);
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const staff = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password,
      role: "staff",
      createdBy: req.user.id
    });

    return res.status(201).json({
      message: "Staff created",
      user: sanitizeUser(staff)
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return res.status(409).json({ message: "Email already exists" });
    }

    return res.status(500).json({ message: "Unable to create staff account" });
  }
});

// Admin: get all staff
router.get("/staff", verify, isAdmin, async (_req, res) => {
  try {
    const staff = await User.find({ role: "staff" }).sort({ createdAt: -1 });
    return res.json(staff.map(sanitizeUser));
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch staff list" });
  }
});

// Admin: delete staff
router.delete("/staff/:id", verify, isAdmin, async (req, res) => {
  try {
    const removed = await User.findOneAndDelete({ _id: req.params.id, role: "staff" });
    if (!removed) {
      return res.status(404).json({ message: "Staff member not found" });
    }

    return res.json({ message: "Staff deleted" });
  } catch (error) {
    return res.status(400).json({ message: "Invalid staff id" });
  }
});

module.exports = router;
