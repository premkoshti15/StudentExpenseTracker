import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { DonutPieChart, RowBarChart } from "../../components/Charts";
import api from "../../utils/api";

const StudentAnalytics = () => {
  const [summary, setSummary] = useState({
    total: 0,
    count: 0,
    categoryTotals: {},
    monthlyTotals: {},
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get("/expenses/summary/analytics");

        const data = response.data?.data || response.data || {};

        setSummary({
          total: Number(data.total ?? data.totalSpent ?? 0),
          count: Number(data.count ?? data.expenseCount ?? 0),
          categoryTotals: data.categoryTotals || {},
          monthlyTotals: data.monthlyTotals || {},
        });
      } catch (err) {
        console.error("Analytics API Error:", err);
        setError("Unable to load expense analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const categoryEntries = Object.entries(
    summary.categoryTotals
  ).filter(([, value]) => Number(value) > 0);

  const colors = [
    "#10b981",
    "#f59e0b",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
  ];

  const categoryPieData = categoryEntries.map(([cat, val], idx) => ({
    label: cat,
    value: Number(val),
    color: colors[idx % colors.length],
  }));

  const categoryBarItems = categoryEntries.map(([cat, val], idx) => ({
    label: cat,
    value: Number(val),
    color: colors[idx % colors.length],
  }));

  const totalSpent = summary.total || categoryEntries.reduce(
    (sum, [, value]) => sum + Number(value),
    0
  );

  const dominantCategory = [...categoryEntries].sort(
    (a, b) => Number(b[1]) - Number(a[1])
  )[0]?.[0] || "No expenses yet";

  return (
    <Layout role="student" title="Personal Expense Analytics">
      <div className="analytics-page-container">

        <div className="analytics-hero-bar">

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Total Spending</span>
            <span className="hero-stat-num text-emerald">
              ₹{totalSpent.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Active Categories</span>
            <span className="hero-stat-num text-blue">
              {categoryEntries.length} Categories
            </span>
          </div>

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Dominant Expense</span>
            <span className="hero-stat-num text-amber">
              {dominantCategory}
            </span>
          </div>

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Recorded Expenses</span>
            <span className="hero-stat-num text-purple">
              {summary.count}
            </span>
          </div>

        </div>

        {loading ? (
          <div className="analytics-card">
            Loading your expense analytics...
          </div>
        ) : error ? (
          <div className="analytics-card">
            {error}
          </div>
        ) : summary.count === 0 && categoryEntries.length === 0 ? (
          <div className="analytics-card">
            <h3>No Expense Records Found</h3>
            <p>Add an expense to view your analytics.</p>
          </div>
        ) : (
          <div className="analytics-charts-grid">

            <div className="analytics-card">
              <DonutPieChart
                title="Category Breakdown"
                data={categoryPieData}
              />
            </div>

            <div className="analytics-card">
              <RowBarChart
                title="Category Ranking"
                items={categoryBarItems}
              />
            </div>

          </div>
        )}

      </div>
    </Layout>
  );
};

export default StudentAnalytics;