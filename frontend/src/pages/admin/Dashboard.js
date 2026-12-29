import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { DualColumnChart } from "../../components/Charts";
import api from "../../utils/api";

const AdminDashboard = () => {

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await api.get("/admin/dashboard");

        setStats(data);

      } catch (err) {
        console.error("Dashboard error:", err);

        setError(
          "Unable to load dashboard data. Please check your backend connection."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;
  };

  const statCardsData = [
    {
      label: "Registered Students",
      value: stats?.totalStudents ?? 0,
      icon: "🎓",
      color: "#8b5cf6",
      bg: "rgba(139, 92, 246, 0.15)"
    },
    {
      label: "Total Expense Records",
      value: stats?.totalExpenses ?? 0,
      icon: "📋",
      color: "#06b6d4",
      bg: "rgba(6, 182, 212, 0.15)"
    },
    {
      label: "Expenses This Month",
      value: formatCurrency(stats?.monthlyExpenses),
      icon: "📉",
      color: "#f43f5e",
      bg: "rgba(244, 63, 94, 0.15)"
    },
    {
      label: "Total Budget Allocated",
      value: formatCurrency(stats?.totalBudget),
      icon: "💰",
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.15)"
    },
    {
      label: "Total Money Spent",
      value: formatCurrency(stats?.totalAmount),
      icon: "💳",
      color: "#f59e0b",
      bg: "rgba(245, 158, 11, 0.15)"
    },
    {
      label: "Average Student Spending",
      value: formatCurrency(stats?.averageStudentSpending),
      icon: "📊",
      color: "#6366f1",
      bg: "rgba(99, 102, 241, 0.15)"
    },
    {
      label: "Highest Spending Category",
      value: stats?.highestCategory || "No Data",
      icon: "🏆",
      color: "#eab308",
      bg: "rgba(234, 179, 8, 0.15)"
    },
    {
      label: "Active Students This Month",
      value: stats?.activeStudents ?? 0,
      icon: "👨‍🎓",
      color: "#14b8a6",
      bg: "rgba(20, 184, 166, 0.15)"
    }
  ];

  return (
    <Layout role="admin" title="Admin Dashboard">

      <div className="skool-dashboard-grid">

        <div className="dashboard-left-column">

          {error && (
            <div style={{
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "12px",
              background: "#fee2e2",
              color: "#b91c1c"
            }}>
              {error}
            </div>
          )}

          {/* DASHBOARD STATISTICS */}

          <div className="stat-cards-8-grid">

            {statCardsData.map((card, index) => (

              <div
                key={index}
                className="stat-card-box"
              >

                <div className="stat-card-top">

                  <span className="stat-card-label">
                    {card.label}
                  </span>

                  <div
                    className="stat-card-icon-pill"
                    style={{
                      background: card.bg,
                      color: card.color,
                      fontSize: "20px"
                    }}
                  >
                    {card.icon}
                  </div>

                </div>

                <div className="stat-card-bottom">

                  <span className="stat-main-number">
                    {loading ? "..." : card.value}
                  </span>

                </div>

              </div>

            ))}

          </div>

          {/* MONTHLY BUDGET VS EXPENSES */}

          <div className="dashboard-section-box">

            <DualColumnChart
              title="Monthly Budget vs Expenses"
              session={`Session: ${stats?.year || new Date().getFullYear()}`}
              data={stats?.monthlyData || []}
              firstLabel="Budget Allocated"
              secondLabel="Expenses"
            />

          </div>

        </div>

      </div>

    </Layout>
  );
};

export default AdminDashboard;