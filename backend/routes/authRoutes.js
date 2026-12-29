const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};


// STUDENT REGISTRATION
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, college } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
      college,
      role: "student",
    });

    res.status(201).json({
      message: "Registration successful",
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// SECURE LOGIN
router.post("/login", async (req, res) => {
  try {
    const input = (
      req.body.email ||
      req.body.username ||
      req.body.name ||
      ""
    ).trim();

    const password = req.body.password;
    const requestedRole = req.body.role || "student";

    if (!input || typeof password !== "string" || !password) {
      return res.status(400).json({
        message: "Please enter username/email and password",
      });
    }

    if (!["admin", "student"].includes(requestedRole)) {
      return res.status(400).json({
        message: "Invalid login role",
      });
    }

    // Find user from MongoDB
    const normalizedInput = input.toLowerCase();

    const user = await User.findOne({
      $or: [
        { email: normalizedInput },
        { name: input },
      ],
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid username/email or password",
      });
    }

    // Verify password using bcrypt
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username/email or password",
      });
    }

    // Verify actual database role
    if (user.role !== requestedRole) {
      return res.status(403).json({
        message: "You are not authorized to access this portal",
      });
    }

    // Generate secure token
    const token = generateToken(user._id);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      college: user.college,
      token,
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed. Please try again.",
    });
  }
});


// GET CURRENT USER
router.get("/me", protect, async (req, res) => {
  res.json(req.user);
});


// UPDATE PROFILE
router.put("/me", protect, async (req, res) => {
  try {
    const { name, college, password } = req.body;

    const user = await User.findById(req.user._id);

    if (name) user.name = name.trim();

    if (college !== undefined) {
      user.college = college;
    }

    if (password) {
      if (typeof password !== "string" || password.length < 8) {
        return res.status(400).json({
          message: "Password must contain at least 8 characters",
        });
      }

      user.password = await bcrypt.hash(password, 12);
    }

    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      college: user.college,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;