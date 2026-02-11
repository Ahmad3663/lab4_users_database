const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST /users - create one user
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    return res.status(201).json(saved);
  } catch (err) {
    // Duplicate email (unique index) -> Mongo error code 11000
    if (err && err.code === 11000) {
      return res.status(400).json({
        error: "ValidationError",
        message: "Email already exists (must be unique)",
        details: { email: "Duplicate email" },
      });
    }

    // Mongoose validation errors
    if (err && err.name === "ValidationError") {
      const details = {};
      for (const key of Object.keys(err.errors)) {
        details[key] = err.errors[key].message;
      }
      return res.status(400).json({
        error: "ValidationError",
        message: "User validation failed",
        details,
      });
    }

    return res.status(500).json({
      error: "ServerError",
      message: err?.message || "Unexpected server error",
    });
  }
});

module.exports = router;
