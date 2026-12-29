const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: {
      type: String,
      enum: ["Food", "Travel", "Books", "Rent", "Entertainment", "Shopping", "Other"],
      default: "Other",
    },
    date: { type: Date, default: Date.now },
    note: { type: String, default: "" },
  },
  { timestamps: true }
);

// Speeds up "get my expenses sorted by date" and admin's global sorted list
expenseSchema.index({ user: 1, date: -1 });
expenseSchema.index({ date: -1 });

module.exports = mongoose.model("Expense", expenseSchema);
