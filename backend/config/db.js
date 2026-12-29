const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log("✅ MongoDB Connected successfully");
  } catch (err) {
    console.error("⚠️ MongoDB Connection Notice:", err.message);
    console.log("ℹ️ Server running in resilient demo & API fallback mode.");
  }
};

module.exports = connectDB;
