import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { DonutPieChart, RowBarChart } from "../../components/Charts";
import api from "../../utils/api";

const AdminAnalytics = () => {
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
        setLoading(true);
        setError("");

        const { data } = await api.get("/admin/analytics");

        setSummary({
          total: Number(data.total) || 0,
          count: Number(data.count) || 0,
          categoryTotals: data.categoryTotals || {},
          monthlyTotals: data.monthlyTotals || {},
        });
      } catch (err) {
        console.error("Admin Analytics Error:", err);
        setError("Unable to load admin analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const colors = [
    "#10b981",
    "#f59e0b",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
  ];

  const categoryEntries = Object.entries(summary.categoryTotals)
    .filter(([, value]) => Number(value) > 0);

  const categoryPieData = categoryEntries.map(
    ([category, amount], index) => ({
      label: category,
      value: Number(amount),
      color: colors[index % colors.length],
    })
  );

  const categoryBarItems = categoryEntries.map(
    ([category, amount], index) => ({
      label: category,
      value: Number(amount),
      color: colors[index % colors.length],
    })
  );

  const dominantCategory = categoryEntries.length
    ? [...categoryEntries].sort(
      (a, b) => Number(b[1]) - Number(a[1])
    )[0][0]
    : "No expenses yet";

  return (
    <Layout role="admin" title="Visual Analytics">
      <div className="analytics-page-container">

        <div className="analytics-hero-bar">

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Total Spending</span>
            <span className="hero-stat-num text-emerald">
              ₹{summary.total.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Spending Categories</span>
            <span className="hero-stat-num text-blue">
              {categoryEntries.length} Categories
            </span>
          </div>

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Highest Category</span>
            <span className="hero-stat-num text-amber">
              {dominantCategory}
            </span>
          </div>

          <div className="hero-stat-pill">
            <span className="hero-stat-lbl">Recorded Expenses</span>
            <span className="hero-stat-num text-purple">
              {summary.count} Items
            </span>
          </div>

        </div>

        <div className="analytics-charts-grid">

          {loading ? (
            <div className="analytics-card">
              <h3>Loading analytics...</h3>
            </div>
          ) : error ? (
            <div className="analytics-card">
              <h3>{error}</h3>
            </div>
          ) : categoryEntries.length === 0 ? (
            <div className="analytics-card">
              <h3>No expense records found.</h3>
              <p>Expense analytics will appear when students add expenses.</p>
            </div>
          ) : (
            <>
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
            </>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default AdminAnalytics;