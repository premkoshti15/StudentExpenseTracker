import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import { DonutPieChart } from "../../components/Charts";
import api from "../../utils/api";

const StudentDashboard = () => {
  const [summary, setSummary] = useState({
    total: 0,
    count: 0,
    categoryTotals: {},
  });

  const [budgetData, setBudgetData] = useState({
    budget: 0,
    spent: 0,
    remaining: 0,
  });
  const [recentExpenses, setRecentExpenses] = useState([
    {
      _id: "1",
      title: "Semester Reference Books",
      category: "Books & Study",
      amount: 2400,
      date: "2024-06-20",
    },
    {
      _id: "2",
      title: "Monthly Mess Meal Plan",
      category: "Food & Snacks",
      amount: 3500,
      date: "2024-06-18",
    },
    {
      _id: "3",
      title: "Campus Metro Pass",
      category: "Travel",
      amount: 850,
      date: "2024-06-15",
    },
    {
      _id: "4",
      title: "Hostel Utility Bill",
      category: "Hostel / Rent",
      amount: 1500,
      date: "2024-06-10",
    },
    {
      _id: "5",
      title: "Stationery & Project Printouts",
      category: "Books & Study",
      amount: 650,
      date: "2024-06-05",
    },
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();

      const results = await Promise.allSettled([
        api.get("/expenses/summary/analytics"),
        api.get("/expenses"),
        api.get(`/budget/${year}/${month}`),
      ]);

      // Real expense summary
      if (results[0].status === "fulfilled") {
        setSummary(results[0].value.data);
      } else {
        console.error("Summary loading failed:", results[0].reason);
      }

      // Real recent expenses
      if (results[1].status === "fulfilled") {
        const expenses = results[1].value.data;
        setRecentExpenses(Array.isArray(expenses) ? expenses.slice(0, 5) : []);
      } else {
        console.error("Expenses loading failed:", results[1].reason);
      }

      // Real monthly budget
      if (results[2].status === "fulfilled") {
        setBudgetData(results[2].value.data);
      } else {
        console.error("Budget loading failed:", results[2].reason);
      }
    };

    fetchDashboardData();
  }, []);

  const studentStatCards = [
    {
      label: "Monthly Budget Limit",
      value: `₹ ${budgetData.budget?.toLocaleString()}`,
      iconBg: "rgba(59, 130, 246, 0.15)",
      iconColor: "#3b82f6",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      label: "Total Amount Spent",
      value: `₹ ${(summary.total || 0).toLocaleString()}`,
      iconBg: "rgba(244, 63, 94, 0.15)",
      iconColor: "#f43f5e",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      label: "Remaining Balance",
      value: budgetData.budget > 0
        ? `₹ ${budgetData.remaining.toLocaleString()}`
        : "Set Budget",
      iconBg: "rgba(16, 185, 129, 0.15)",
      iconColor: "#10b981",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      ),
    },
    {
      label: "Recorded Expenses",
      value: `${summary.count || recentExpenses.length} Items`,
      iconBg: "rgba(168, 85, 247, 0.15)",
      iconColor: "#a855f7",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      ),
    },
  ];

  const categoryPieData = Object.entries(
    summary.categoryTotals || {}
  ).map(([cat, val], idx) => {
    const colors = [
      "#10b981",
      "#f59e0b",
      "#3b82f6",
      "#8b5cf6",
      "#ec4899",
      "#06b6d4",
    ];

    return {
      label: cat,
      value: val,
      color: colors[idx % colors.length],
    };
  });

  return (
    <Layout role="student" title="Student Dashboard">
      {/* Main Dashboard - Full Width */}
      <div className="skool-dashboard-grid">
        <div className="dashboard-left-column">
          {/* Stat Cards */}
          <div className="stat-cards-4-grid">
            {studentStatCards.map((card, idx) => (
              <div key={idx} className="stat-card-box">
                <div className="stat-card-top">
                  <span className="stat-card-label">
                    {card.label}
                  </span>

                  <div
                    className="stat-card-icon-pill"
                    style={{
                      background: card.iconBg,
                      color: card.iconColor,
                    }}
                  >
                    {card.icon}
                  </div>
                </div>

                <div className="stat-card-bottom">
                  <span className="stat-main-number">
                    {card.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-bar">
            <Link
              to="/student/add-expense"
              className="quick-action-pill coral-pill"
            >
              <span>➕ Add New Expense</span>
            </Link>

            <Link
              to="/student/budget"
              className="quick-action-pill blue-pill"
            >
              <span>💳 Adjust Monthly Budget</span>
            </Link>

            <Link
              to="/student/analytics"
              className="quick-action-pill emerald-pill"
            >
              <span>📊 View Visual Analytics</span>
            </Link>
          </div>

          {/* Category Breakdown + Recent Transactions */}
          <div className="dual-donut-charts-row">
            <DonutPieChart
              title="My Spending by Category"
              data={categoryPieData}
            />

            <div className="donut-chart-card">
              <div className="widget-header-row">
                <h3 className="chart-main-title">
                  Recent Transactions
                </h3>

                <Link
                  to="/student/manage-expenses"
                  className="text-link-sm"
                >
                  View All →
                </Link>
              </div>

              <div className="table-responsive-box">
                <table className="skool-data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th style={{ textAlign: "right" }}>
                        Amount
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentExpenses.length > 0 ? (
                      recentExpenses.map((exp) => (
                        <tr key={exp._id}>
                          <td>
                            <strong>{exp.title}</strong>
                          </td>

                          <td>
                            <span className="badge-pill">
                              {exp.category}
                            </span>
                          </td>

                          <td style={{ textAlign: "right" }}>
                            <strong className="text-coral">
                              ₹{exp.amount}
                            </strong>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" style={{ textAlign: "center", padding: "25px" }}>
                          No expenses recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
