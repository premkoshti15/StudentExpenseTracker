const express = require("express");
const User = require("../models/User");
const Expense = require("../models/Expense");
const Budget = require("../models/Budget");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.use(protect, adminOnly);

// GET ALL STUDENTS
router.get("/students", async (req, res) => {
  try {
    const students = await User.find({ role: "student" })
      .select("-password")
      .lean();

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE STUDENT
router.delete("/students/:id", async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student"
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    await Expense.deleteMany({ user: req.params.id });
    await Budget.deleteMany({ user: req.params.id });

    res.json({ message: "Student removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL EXPENSES
router.get("/expenses", async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 200, 500);
    const skip = Number(req.query.skip) || 0;

    const expenses = await Expense.find()
      .populate("user", "name email college")
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADMIN DASHBOARD
router.get("/dashboard", async (req, res) => {
  try {
    const now = new Date();

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const endOfYear = new Date(now.getFullYear() + 1, 0, 1);

    const [
      totalStudents,
      totalExpenses,
      totalAmountResult,
      monthlyExpenseResult,
      budgetResult,
      activeStudents,
      categoryResult
    ] = await Promise.all([
      User.countDocuments({ role: "student" }),

      Expense.countDocuments(),

      Expense.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" }
          }
        }
      ]),

      Expense.aggregate([
        {
          $match: {
            date: {
              $gte: startOfMonth,
              $lt: startOfNextMonth
            }
          }
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" }
          }
        }
      ]),

      Budget.aggregate([
        {
          $match: { year: now.getFullYear() }
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" }
          }
        }
      ]),

      Expense.distinct("user", {
        date: {
          $gte: startOfMonth,
          $lt: startOfNextMonth
        }
      }),

      Expense.aggregate([
        {
          $group: {
            _id: "$category",
            total: { $sum: "$amount" }
          }
        },
        { $sort: { total: -1 } },
        { $limit: 1 }
      ])
    ]);

    const totalAmount = totalAmountResult[0]?.total || 0;
    const monthlyExpenses = monthlyExpenseResult[0]?.total || 0;
    const totalBudget = budgetResult[0]?.total || 0;
    const highestCategory = categoryResult[0]?._id || "No Data";
    const highestCategoryAmount = categoryResult[0]?.total || 0;

    const averageStudentSpending =
      totalStudents > 0 ? totalAmount / totalStudents : 0;

    const monthlyBudget = await Budget.aggregate([
      { $match: { year: now.getFullYear() } },
      {
        $group: {
          _id: "$month",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const monthlyExpenseData = await Expense.aggregate([
      {
        $match: {
          date: {
            $gte: startOfYear,
            $lt: endOfYear
          }
        }
      },
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      }
    ]);

    const monthNames = [
      "Jan", "Feb", "Mar", "Apr",
      "May", "Jun", "Jul", "Aug",
      "Sep", "Oct", "Nov", "Dec"
    ];

    const monthlyData = monthNames.map((month, index) => {
      const monthNumber = index + 1;

      const budget = monthlyBudget.find(
        item => item._id === monthNumber
      )?.total || 0;

      const expense = monthlyExpenseData.find(
        item => item._id === monthNumber
      )?.total || 0;

      return {
        month,
        collection: budget,
        expense
      };
    });

    res.json({
      totalStudents,
      totalExpenses,
      totalAmount,
      monthlyExpenses,
      totalBudget,
      activeStudents: activeStudents.length,
      averageStudentSpending,
      highestCategory,
      highestCategoryAmount,
      monthlyData,
      year: now.getFullYear()
    });

  } catch (error) {
    console.error("Admin dashboard error:", error);

    res.status(500).json({
      message: "Unable to load dashboard statistics"
    });
  }
});

// ADMIN VISUAL ANALYTICS
router.get("/analytics", async (req, res) => {
  try {
    const [
      totalExpenses,
      totalAmountResult,
      byCategory,
      byMonth
    ] = await Promise.all([
      Expense.countDocuments(),

      Expense.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" }
          }
        }
      ]),

      Expense.aggregate([
        {
          $group: {
            _id: "$category",
            total: { $sum: "$amount" }
          }
        },
        { $sort: { total: -1 } }
      ]),

      Expense.aggregate([
        {
          $group: {
            _id: {
              $dateToString: {
                format: "%Y-%m",
                date: "$date"
              }
            },
            total: { $sum: "$amount" }
          }
        },
        { $sort: { _id: 1 } }
      ])
    ]);

    const total = totalAmountResult[0]?.total || 0;

    const categoryTotals = Object.fromEntries(
      byCategory.map(item => [item._id, item.total])
    );

    const monthlyTotals = Object.fromEntries(
      byMonth.map(item => [item._id, item.total])
    );

    res.json({
      total,
      count: totalExpenses,
      categoryTotals,
      monthlyTotals
    });

  } catch (err) {
    console.error("Admin analytics error:", err);

    res.status(500).json({
      message: "Unable to load admin analytics."
    });
  }
});

// ADMIN REPORTS
router.get("/reports", async (req, res) => {
  try {
    const results = await Expense.aggregate([
      {
        $group: {
          _id: "$user",
          total: { $sum: "$amount" },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          name: "$user.name",
          email: "$user.email",
          total: 1,
          count: 1,
          _id: 0
        }
      }
    ]);

    res.json({ topSpenders: results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;