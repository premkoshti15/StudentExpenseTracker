import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../utils/api";

const monthsList = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Budget = () => {
  const now = new Date();

  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

  const [inputAmount, setInputAmount] = useState("");

  // No demo data
  const [data, setData] = useState({
    budget: 0,
    spent: 0,
    remaining: 0,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load actual budget and expenses from MongoDB
  const loadBudget = async (month, year) => {
    try {
      const response = await api.get(`/budget/${year}/${month}`);

      const result = response.data;

      setData({
        budget: Number(result.budget) || 0,
        spent: Number(result.spent) || 0,
        remaining: Number(result.remaining) || 0,
      });
    } catch (err) {
      console.error("Budget loading failed:", err);

      setData({
        budget: 0,
        spent: 0,
        remaining: 0,
      });
    }
  };

  useEffect(() => {
    loadBudget(selectedMonth, selectedYear);
  }, [selectedMonth, selectedYear]);

  // Save budget
  const handleUpdateBudget = async (e) => {
    e.preventDefault();

    const val = Number(inputAmount);

    if (!val || val <= 0) {
      setMessage("❌ Please enter a valid positive budget amount.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await api.post("/budget", {
        month: Number(selectedMonth),
        year: Number(selectedYear),
        amount: val,
      });

      // Reload actual data from backend
      await loadBudget(selectedMonth, selectedYear);

      setMessage(
        `✅ Budget for ${monthsList[selectedMonth - 1]} ${selectedYear} updated to ₹${val.toLocaleString()} successfully!`
      );

      setInputAmount("");
    } catch (err) {
      console.error("Budget saving failed:", err);

      setMessage(
        `❌ ${err.response?.data?.message || "Unable to save budget. Please try again."}`
      );
    } finally {
      setLoading(false);
    }
  };

  const percentUsed =
    data.budget > 0
      ? Math.min(100, Math.round((data.spent / data.budget) * 100))
      : 0;

  const isOverBudget = data.spent > data.budget && data.budget > 0;
  const isNearLimit = percentUsed >= 80 && !isOverBudget;

  return (
    <Layout role="student" title="Monthly Budget Planner">
      <div className="budget-page-container">

        {/* Month and Year Selector */}
        <div className="budget-controls-card">
          <div className="budget-controls-left">
            <h2 className="section-title">
              📅 {monthsList[selectedMonth - 1]} {selectedYear} Planning
            </h2>

            <p className="section-subtitle">
              Manage, adjust and monitor your spending limits in real time
            </p>
          </div>

          <div className="budget-selectors-row">
            <div className="select-pill-wrapper">
              <select
                className="chart-select"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
              >
                {monthsList.map((mName, idx) => (
                  <option key={idx} value={idx + 1}>
                    {mName}
                  </option>
                ))}
              </select>
            </div>

            <div className="select-pill-wrapper">
              <select
                className="chart-select"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
              >
                <option value={2024}>2024</option>
                <option value={2025}>2025</option>
                <option value={2026}>2026</option>
                <option value={2027}>2027</option>
              </select>
            </div>
          </div>
        </div>

        {/* Budget Statistics */}
        <div className="budget-stats-grid">
          <div className="budget-stat-box">
            <div className="stat-top-lbl">Assigned Monthly Budget</div>
            <div className="stat-num-val text-blue">
              ₹{data.budget.toLocaleString("en-IN")}
            </div>
            <span className="stat-helper-pill">Target Cap</span>
          </div>

          <div className="budget-stat-box">
            <div className="stat-top-lbl">Current Month Expenditure</div>
            <div className="stat-num-val text-coral">
              ₹{data.spent.toLocaleString("en-IN")}
            </div>
            <span className="stat-helper-pill coral">
              {percentUsed}% Used
            </span>
          </div>

          <div className="budget-stat-box">
            <div className="stat-top-lbl">Available Balance</div>
            <div
              className={`stat-num-val ${data.remaining >= 0 ? "text-emerald" : "text-coral"
                }`}
            >
              ₹{data.remaining.toLocaleString("en-IN")}
            </div>

            <span
              className={`stat-helper-pill ${data.remaining >= 0 ? "emerald" : "coral"
                }`}
            >
              {data.remaining >= 0 ? "Under Control" : "Over Budget"}
            </span>
          </div>
        </div>

        {/* Budget Consumption Meter */}
        <div className="budget-meter-card">
          <div className="meter-header">
            <div>
              <h3 className="chart-main-title">
                Budget Consumption Meter
              </h3>

              <p className="section-subtitle">
                {isOverBudget
                  ? "⚠️ Warning: You have exceeded your monthly allocated budget!"
                  : isNearLimit
                    ? "⚡ Notice: You have used over 80% of your planned budget."
                    : "✓ Great job! Your spending is currently within budget limits."}
              </p>
            </div>

            <span
              className={`meter-percent-badge ${isOverBudget ? "coral" : isNearLimit ? "amber" : "emerald"
                }`}
            >
              {percentUsed}% Consumed
            </span>
          </div>

          <div className="budget-track-bar">
            <div
              className="budget-fill-bar"
              style={{
                width: `${percentUsed}%`,
                background: isOverBudget
                  ? "linear-gradient(90deg, #f59e0b, #ef4444)"
                  : isNearLimit
                    ? "linear-gradient(90deg, #3b82f6, #f59e0b)"
                    : "linear-gradient(90deg, #10b981, #059669)",
              }}
            />
          </div>

          <div className="budget-legend-endpoints">
            <span>₹0 Spent</span>
            <span>
              ₹{data.spent.toLocaleString("en-IN")} / ₹
              {data.budget.toLocaleString("en-IN")} Cap
            </span>
          </div>
        </div>

        {/* Set or Update Budget */}
        <div className="budget-form-card">
          <h3 className="chart-main-title">
            Set or Adjust Budget Amount
          </h3>

          <p className="section-subtitle">
            Enter your desired maximum spending limit for this month
          </p>

          {message && (
            <div
              className={
                message.startsWith("❌")
                  ? "auth-error-alert animate-shake"
                  : "alert-success animate-fade-in"
              }
            >
              {message}
            </div>
          )}

          <form onSubmit={handleUpdateBudget} className="budget-input-form">
            <div className="budget-input-field">
              <label>Monthly Budget Amount (₹)</label>

              <div className="input-currency-wrapper">
                <span className="currency-symbol">₹</span>

                <input
                  type="number"
                  placeholder="e.g. 25000"
                  value={inputAmount}
                  onChange={(e) => setInputAmount(e.target.value)}
                  min="100"
                  step="100"
                  required
                />
              </div>
            </div>

            <button
              className="btn-primary btn-3d-raised"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Updating Budget..."
                : `💾 Save Budget for ${monthsList[selectedMonth - 1]} →`}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Budget;