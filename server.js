const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
require("dotenv").config();

const usersRouter = require("./routes/users");

const app = express();
app.use(bodyParser.json());

// Health check
app.get("/", (req, res) => res.json({ status: "ok", service: "lab4_users_database" }));

// Routes
app.use("/users", usersRouter);

// Connect to MongoDB Atlas
const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT || 8081;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env file. Copy .env.example to .env and fill it.");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
