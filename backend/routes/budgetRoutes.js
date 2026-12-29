const express = require("express");
const Budget = require("../models/Budget");
const Expense = require("../models/Expense");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { month, year, amount } = req.body;
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, month, year },
      { amount },
      { new: true, upsert: true }
    );
    res.json(budget);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:year/:month", protect, async (req, res) => {
  try {
    const { year, month } = req.params;
    const budget = await Budget.findOne({
      user: req.user._id,
      month: Number(month),
      year: Number(year),
    });

    const start = new Date(Number(year), Number(month) - 1, 1);
    const end = new Date(Number(year), Number(month), 1);

    const expenses = await Expense.find({
      user: req.user._id,
      date: { $gte: start, $lt: end },
    });

    const spent = expenses.reduce((sum, e) => sum + e.amount, 0);

    res.json({
      budget: budget ? budget.amount : 0,
      spent,
      remaining: (budget ? budget.amount : 0) - spent,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
