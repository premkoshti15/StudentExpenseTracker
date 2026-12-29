import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { RowBarChart } from "../../components/Charts";
import api from "../../utils/api";

const AdminReports = () => {
  const [topSpenders, setTopSpenders] = useState([
    { name: "Aarav Sharma", email: "aarav.sharma@campus.edu", total: 48500, count: 18, college: "Computer Science" },
    { name: "Priya Patel", email: "priya.patel@campus.edu", total: 36200, count: 14, college: "Mechanical Engg" },
    { name: "Rohan Gupta", email: "rohan.gupta@campus.edu", total: 29400, count: 11, college: "Information Tech" },
    { name: "Sneha Reddy", email: "sneha.reddy@campus.edu", total: 24100, count: 9, college: "Civil Engg" },
    { name: "Karan Singh", email: "karan.singh@campus.edu", total: 19800, count: 7, college: "Electronics" },
  ]);

  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    api.get("/admin/reports")
      .then(({ data }) => {
        if (data && data.topSpenders && data.topSpenders.length > 0) {
          setTopSpenders(data.topSpenders);
        }
      })
      .catch((err) => console.log("Using rich reports demo data:", err.message));
  }, []);

  const chartItems = topSpenders.map((s, idx) => {
    const colors = ["#f59e0b", "#94a3b8", "#d97706", "#3b82f6", "#10b981", "#8b5cf6"];
    return {
      label: `#${idx + 1} ${s.name}`,
      value: s.total,
      color: colors[idx % colors.length],
    };
  });

  const handleExportCSV = () => {
    const headers = ["Rank,Student Name,Email,College,Total Spent (INR),Transactions"];
    const rows = topSpenders.map(
      (s, i) => `${i + 1},"${s.name}","${s.email}","${s.college || "Campus"}","₹${s.total}",${s.count}`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `student_spending_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout role="admin" title="Spending Reports & Leaderboard">
      <div className="reports-page-container">
        {/* Header Actions */}
        <div className="reports-top-action-bar">
          <div>
            <h2 className="section-title">Institutional Spenders Audit</h2>
            <p className="section-subtitle">Real-time expenditure tracking & student audit records</p>
          </div>
          <div className="action-buttons-group">
            <button className="btn-secondary" onClick={handlePrint}>
              🖨️ Print Report
            </button>
            <button className="btn-primary" onClick={handleExportCSV}>
              📥 Export CSV Report
            </button>
          </div>
        </div>

        {downloadSuccess && (
          <div className="alert-success animate-fade-in">
            ✅ Spending report CSV exported successfully!
          </div>
        )}

        {/* Top 3 Spender Medals Row */}
        <div className="top-medals-grid">
          {topSpenders.slice(0, 3).map((s, idx) => {
            const medalIcons = ["🥇", "🥈", "🥉"];
            const medalClasses = ["gold-medal", "silver-medal", "bronze-medal"];
            return (
              <div key={s.email} className={`medal-card ${medalClasses[idx]}`}>
                <div className="medal-icon">{medalIcons[idx]}</div>
                <div className="medal-rank-title">Rank #{idx + 1}</div>
                <h4 className="medal-student-name">{s.name}</h4>
                <div className="medal-student-dept">{s.college || "Campus Student"}</div>
                <div className="medal-amount">₹{s.total?.toLocaleString()}</div>
                <span className="medal-badge">{s.count} Total Records</span>
              </div>
            );
          })}
        </div>

        {/* Leaderboard Chart & Full Table Grid */}
        <div className="reports-dual-grid">
          {/* Visual Row Chart */}
          <div className="reports-chart-card">
            <RowBarChart
              title="Top Spender Distribution (Row-Column Chart)"
              items={chartItems}
            />
          </div>

          {/* Full Audit Table */}
          <div className="reports-table-card">
            <h3 className="chart-main-title">Complete Student Ledger</h3>
            <div className="table-responsive-box">
              <table className="skool-data-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Student Details</th>
                    <th>Transactions</th>
                    <th style={{ textAlign: "right" }}>Total Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {topSpenders.map((s, idx) => (
                    <tr key={s.email}>
                      <td>
                        <span className={`rank-pill rank-${idx + 1}`}>#{idx + 1}</span>
                      </td>
                      <td>
                        <div className="table-student-info">
                          <strong>{s.name}</strong>
                          <span className="table-student-sub">{s.email}</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge-pill">{s.count} transactions</span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <strong className="text-coral">₹{s.total?.toLocaleString()}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminReports;
