const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User");

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Missing MONGODB_URI in .env file");
    process.exit(1);
  }

  const jsonPath = path.join(__dirname, "UsersData.json");
  const raw = fs.readFileSync(jsonPath, "utf-8");
  const users = JSON.parse(raw);

  await mongoose.connect(uri);
  console.log("MongoDB connected");

  // Ensure unique index for email
  await User.init();

  // Insert (skip duplicates if you run more than once)
  for (const u of users) {
    try {
      await User.create(u);
      console.log("Inserted:", u.email);
    } catch (e) {
      if (e.code === 11000) {
        console.log("Skipped duplicate:", u.email);
      } else {
        console.log("Failed:", u.email, "-", e.message);
      }
    }
  }

  await mongoose.disconnect();
  console.log("Done");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
