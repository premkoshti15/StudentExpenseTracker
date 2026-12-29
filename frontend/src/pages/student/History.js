import { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import api from "../../utils/api";

const categoriesList = ["All", "Food", "Travel", "Books", "Rent", "Entertainment", "Shopping", "Other"];

const defaultFallbackExpenses = [
  { _id: "exp-h1", title: "Semester Reference Books & Manuals", amount: 2400, category: "Books", date: "2024-06-20", note: "Academic library recommended textbooks" },
  { _id: "exp-h2", title: "Monthly Mess & Cafeteria Plan", amount: 3500, category: "Food", date: "2024-06-18", note: "Mess dining pass for June" },
  { _id: "exp-h3", title: "Campus Metro Smart Card Pass", amount: 850, category: "Travel", date: "2024-06-15", note: "Monthly transit recharge" },
  { _id: "exp-h4", title: "Hostel Room Electricity Dues", amount: 1500, category: "Rent", date: "2024-06-10", note: "Room utility contribution" },
  { _id: "exp-h5", title: "Weekend Movie & Snacks", amount: 650, category: "Entertainment", date: "2024-06-08", note: "Campus outing with classmates" },
  { _id: "exp-h6", title: "Stationery & Engineering Charts", amount: 420, category: "Shopping", date: "2024-06-05", note: "Drawing charts and pens" },
  { _id: "exp-h7", title: "Cafeteria Breakfast & Coffee", amount: 320, category: "Food", date: "2024-05-28", note: "Exam week snacks" },
  { _id: "exp-h8", title: "Lab Coat & Safety Goggles", amount: 780, category: "Books", date: "2024-05-20", note: "Chemistry lab kit" },
  { _id: "exp-h9", title: "Bus Pass Renewal", amount: 600, category: "Travel", date: "2024-05-14", note: "City transport pass" },
  { _id: "exp-h10", title: "Quarterly Hostel Maintenance", amount: 2200, category: "Rent", date: "2024-05-02", note: "Hostel committee fund" },
  { _id: "exp-h11", title: "Online Coding Certification Course", amount: 1800, category: "Books", date: "2024-04-22", note: "Full-Stack Development course" },
  { _id: "exp-h12", title: "Annual Sports Day Registration", amount: 500, category: "Entertainment", date: "2024-04-10", note: "Campus tournament fee" },
];

const History = () => {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [dateRangeFilter, setDateRangeFilter] = useState("all"); // 'all', '30days', '90days', 'thisYear'
  const [sortBy, setSortBy] = useState("date-desc"); // 'date-desc', 'date-asc', 'amount-desc', 'amount-asc', 'title-asc'
  const [loading, setLoading] = useState(true);
  const [collapsedMonths, setCollapsedMonths] = useState({});
  const location = useLocation();
  const navigate = useNavigate();

  // Sync search parameter from URL query string if provided
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get("search");
    if (searchParam) {
      setSearch(searchParam);
    }
  }, [location.search]);

  // Load history data with local fallback
  const loadHistory = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/expenses");
      if (data && Array.isArray(data) && data.length > 0) {
        setExpenses(data);
      } else {
        // Check if there are local offline expenses
        const local = JSON.parse(localStorage.getItem("student_expenses") || "[]");
        if (local.length > 0) {
          setExpenses(local);
        } else {
          setExpenses(defaultFallbackExpenses);
        }
      }
    } catch (err) {
      console.log("Loading offline history records:", err.message);
      const local = JSON.parse(localStorage.getItem("student_expenses") || "[]");
      if (local.length > 0) {
        setExpenses(local);
      } else {
        setExpenses(defaultFallbackExpenses);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Category Icon & Color Helper
  const getCategoryMeta = (category) => {
    const cat = (category || "").toLowerCase();
    if (cat.includes("food")) return { icon: "🍔", badgeClass: "cat-badge cat-food", label: "Food & Dining" };
    if (cat.includes("travel")) return { icon: "🚆", badgeClass: "cat-badge cat-travel", label: "Travel & Commute" };
    if (cat.includes("book") || cat.includes("academic")) return { icon: "📚", badgeClass: "cat-badge cat-academics", label: "Books & Study" };
    if (cat.includes("rent") || cat.includes("hostel")) return { icon: "🏠", badgeClass: "cat-badge cat-rent", label: "Hostel & Rent" };
    if (cat.includes("entertain") || cat.includes("event")) return { icon: "🎬", badgeClass: "cat-badge cat-events", label: "Entertainment" };
    if (cat.includes("shop")) return { icon: "🛍️", badgeClass: "cat-badge cat-shopping", label: "Shopping" };
    return { icon: "🏷️", badgeClass: "cat-badge cat-other", label: category || "Other" };
  };

  // Safe Date Formatter
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return String(dateStr);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Safe Month Group Key
  const getMonthKey = (dateStr) => {
    if (!dateStr) return "Unspecified Date";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "Other Records";
    return d.toLocaleString("default", { month: "long", year: "numeric" });
  };

  // Filter & Sort Logic
  const filteredAndSortedExpenses = useMemo(() => {
    const now = new Date();

    return expenses
      .filter((e) => {
        // Text search across title, category, note, amount
        const q = (search || "").toLowerCase().trim();
        const titleMatch = (e.title || "").toLowerCase().includes(q);
        const catMatch = (e.category || "").toLowerCase().includes(q);
        const noteMatch = (e.note || "").toLowerCase().includes(q);
        const amtMatch = String(e.amount || "").includes(q);
        const matchesSearch = !q || titleMatch || catMatch || noteMatch || amtMatch;

        // Category filter
        const matchesCategory =
          categoryFilter === "All" ||
          (e.category || "").toLowerCase() === categoryFilter.toLowerCase();

        // Date range filter
        let matchesDate = true;
        if (dateRangeFilter !== "all" && e.date) {
          const itemDate = new Date(e.date);
          if (!isNaN(itemDate.getTime())) {
            const diffDays = (now - itemDate) / (1000 * 60 * 60 * 24);
            if (dateRangeFilter === "30days") matchesDate = diffDays <= 30;
            else if (dateRangeFilter === "90days") matchesDate = diffDays <= 90;
            else if (dateRangeFilter === "thisYear")
              matchesDate = itemDate.getFullYear() === now.getFullYear();
          }
        }

        return matchesSearch && matchesCategory && matchesDate;
      })
      .sort((a, b) => {
        if (sortBy === "date-desc") {
          return new Date(b.date || 0) - new Date(a.date || 0);
        }
        if (sortBy === "date-asc") {
          return new Date(a.date || 0) - new Date(b.date || 0);
        }
        if (sortBy === "amount-desc") {
          return Number(b.amount || 0) - Number(a.amount || 0);
        }
        if (sortBy === "amount-asc") {
          return Number(a.amount || 0) - Number(b.amount || 0);
        }
        if (sortBy === "title-asc") {
          return (a.title || "").localeCompare(b.title || "");
        }
        return 0;
      });
  }, [expenses, search, categoryFilter, dateRangeFilter, sortBy]);

  // Overall statistics for the top KPI row
  const stats = useMemo(() => {
    const totalAmount = filteredAndSortedExpenses.reduce(
      (sum, e) => sum + Number(e.amount || 0),
      0
    );
    const count = filteredAndSortedExpenses.length;
    const avg = count > 0 ? Math.round(totalAmount / count) : 0;

    // Find top category
    const catCounts = {};
    filteredAndSortedExpenses.forEach((e) => {
      const c = e.category || "Other";
      catCounts[c] = (catCounts[c] || 0) + Number(e.amount || 0);
    });

    let topCat = "None";
    let maxSpend = 0;
    Object.entries(catCounts).forEach(([cat, sum]) => {
      if (sum > maxSpend) {
        maxSpend = sum;
        topCat = cat;
      }
    });

    return { totalAmount, count, avg, topCat, maxSpend };
  }, [filteredAndSortedExpenses]);

  // Group by month
  const groupedByMonth = useMemo(() => {
    const groups = {};
    filteredAndSortedExpenses.forEach((e) => {
      const key = getMonthKey(e.date);
      if (!groups[key]) groups[key] = [];
      groups[key].push(e);
    });
    return groups;
  }, [filteredAndSortedExpenses]);

  const monthEntries = Object.entries(groupedByMonth);

  // Toggle Collapse of a Month Card
  const toggleMonthCollapse = (month) => {
    setCollapsedMonths((prev) => ({
      ...prev,
      [month]: !prev[month],
    }));
  };

  // Expand / Collapse All
  const toggleAllMonths = () => {
    const allCollapsed = monthEntries.every(([m]) => collapsedMonths[m]);
    const newState = {};
    monthEntries.forEach(([m]) => {
      newState[m] = !allCollapsed;
    });
    setCollapsedMonths(newState);
  };

  // Export to CSV Function
  const exportToCSV = () => {
    if (filteredAndSortedExpenses.length === 0) {
      alert("No expense records available to export.");
      return;
    }

    const headers = ["Transaction ID", "Date", "Title / Purpose", "Category", "Amount (INR)", "Notes"];
    const rows = filteredAndSortedExpenses.map((e) => [
      `"${e._id || ""}"`,
      `"${formatDate(e.date)}"`,
      `"${(e.title || "").replace(/"/g, '""')}"`,
      `"${e.category || ""}"`,
      Number(e.amount || 0),
      `"${(e.note || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `student_expenses_history_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Trigger Print View
  const handlePrint = () => {
    window.print();
  };

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setDateRangeFilter("all");
    setSortBy("date-desc");
    if (location.search) {
      navigate("/student/history", { replace: true });
    }
  };

  return (
    <Layout role="student" title="Expense History & Audit Log">
      <div className="section-container history-page-container">
        {/* Header Title & Actions */}
        <div className="table-header-action-row history-header">
          <div>
            <div className="history-badge-title">
              <span className="history-log-icon">📜</span>
              <h2 className="section-title">Historical Financial Records</h2>
            </div>
            <p className="section-subtitle">
              Comprehensive audit trail of all student expenditures organized chronologically month by month.
            </p>
          </div>

          <div className="action-buttons-group history-action-buttons">
            <button
              className="btn-secondary btn-3d-raised"
              onClick={exportToCSV}
              title="Download CSV spreadsheet"
            >
              📥 Export CSV
            </button>
            <button
              className="btn-secondary btn-3d-raised"
              onClick={handlePrint}
              title="Print expense statement"
            >
              🖨️ Print Statement
            </button>
            <button
              className="btn-primary btn-3d-raised"
              onClick={() => navigate("/student/add-expense")}
            >
              ➕ Record Expense
            </button>
          </div>
        </div>

        {/* Top Summary KPI Cards */}
        <div className="history-kpi-grid animate-fade-in">
          <div className="history-kpi-card">
            <div className="kpi-icon-bubble coral">₹</div>
            <div className="kpi-info">
              <span className="kpi-label">Total Filtered Spend</span>
              <strong className="kpi-value text-coral">
                ₹{stats.totalAmount.toLocaleString()}
              </strong>
            </div>
          </div>

          <div className="history-kpi-card">
            <div className="kpi-icon-bubble sapphire">📑</div>
            <div className="kpi-info">
              <span className="kpi-label">Logged Entries</span>
              <strong className="kpi-value text-sapphire">
                {stats.count} Transactions
              </strong>
            </div>
          </div>

          <div className="history-kpi-card">
            <div className="kpi-icon-bubble emerald">📊</div>
            <div className="kpi-info">
              <span className="kpi-label">Average per Entry</span>
              <strong className="kpi-value text-emerald">
                ₹{stats.avg.toLocaleString()}
              </strong>
            </div>
          </div>

          <div className="history-kpi-card">
            <div className="kpi-icon-bubble amber">🏆</div>
            <div className="kpi-info">
              <span className="kpi-label">Top Expense Category</span>
              <strong className="kpi-value text-amber">
                {stats.topCat}
              </strong>
            </div>
          </div>
        </div>

        {/* Filter & Control Toolbar */}
        <div className="history-toolbar-card">
          <div className="toolbar-top-row">
            {/* Search Pill */}
            <div className="history-search-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search history by title, category, notes, or amount..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="search-clear-mini"
                  onClick={() => setSearch("")}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Date Range Selector */}
            <div className="select-pill-wrapper">
              <label className="filter-dropdown-label">Period:</label>
              <select
                value={dateRangeFilter}
                onChange={(e) => setDateRangeFilter(e.target.value)}
                className="history-select"
              >
                <option value="all">All Time</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="thisYear">Current Year</option>
              </select>
            </div>

            {/* Sort Selector */}
            <div className="select-pill-wrapper">
              <label className="filter-dropdown-label">Sort:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="history-select"
              >
                <option value="date-desc">Date (Newest First)</option>
                <option value="date-asc">Date (Oldest First)</option>
                <option value="amount-desc">Amount (High to Low)</option>
                <option value="amount-asc">Amount (Low to High)</option>
                <option value="title-asc">Title (A - Z)</option>
              </select>
            </div>

            {(search || categoryFilter !== "All" || dateRangeFilter !== "all" || sortBy !== "date-desc") && (
              <button
                type="button"
                className="btn-reset-filters"
                onClick={resetFilters}
                title="Reset all filters"
              >
                🔄 Reset
              </button>
            )}
          </div>

          {/* Category Filter Pills Bar */}
          <div className="category-pills-bar">
            <span className="pills-title">Category:</span>
            <div className="pills-scroll-container">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-filter-btn ${categoryFilter === cat ? "active" : ""}`}
                  onClick={() => setCategoryFilter(cat)}
                >
                  {cat === "All" ? "🌐 All Categories" : `${getCategoryMeta(cat).icon} ${cat}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Month Accordion Header Bar */}
        {monthEntries.length > 0 && (
          <div className="history-sub-header">
            <span className="showing-records-text">
              Showing <strong>{filteredAndSortedExpenses.length}</strong> records across{" "}
              <strong>{monthEntries.length}</strong> monthly periods
            </span>
            <button
              type="button"
              className="btn-toggle-all"
              onClick={toggleAllMonths}
            >
              {monthEntries.every(([m]) => collapsedMonths[m]) ? "📂 Expand All Months" : "📁 Collapse All Months"}
            </button>
          </div>
        )}

        {/* Main Content Area */}
        {loading ? (
          <div className="reports-table-card">
            <div className="empty-state-box loading-state">
              <div className="classic-spinner large"></div>
              <p className="empty-text">Retrieving student ledger logs...</p>
            </div>
          </div>
        ) : monthEntries.length === 0 ? (
          <div className="reports-table-card">
            <div className="empty-state-box">
              <div className="empty-state-icon">🔍</div>
              <h3 className="empty-state-heading">No Matching Records Found</h3>
              <p className="empty-text">
                {search || categoryFilter !== "All" || dateRangeFilter !== "all"
                  ? "No expenses match your specified criteria. Try clearing filters or refining your query."
                  : "You have not recorded any expenses yet. Start tracking your budget today!"}
              </p>
              <div className="empty-actions">
                <button className="btn-secondary btn-3d-raised" onClick={resetFilters}>
                  Reset All Filters
                </button>
                <button
                  className="btn-primary btn-3d-raised"
                  onClick={() => navigate("/student/add-expense")}
                >
                  ➕ Add First Expense
                </button>
              </div>
            </div>
          </div>
        ) : (
          monthEntries.map(([month, list]) => {
            const isCollapsed = collapsedMonths[month];
            const monthTotal = list.reduce((sum, item) => sum + Number(item.amount || 0), 0);

            return (
              <div className="reports-table-card month-history-card animate-fade-in" key={month}>
                {/* Month Group Header */}
                <div
                  className="month-group-header"
                  onClick={() => toggleMonthCollapse(month)}
                  title="Click to toggle month records"
                >
                  <div className="month-header-left">
                    <span className={`month-accordion-chevron ${isCollapsed ? "collapsed" : ""}`}>
                      ▼
                    </span>
                    <span className="month-calendar-icon">📅</span>
                    <h3 className="month-heading-title">{month}</h3>
                    <span className="month-count-badge">{list.length} {list.length === 1 ? "entry" : "entries"}</span>
                  </div>

                  <div className="month-header-right">
                    <div className="month-subtotal-block">
                      <span className="subtotal-label">Month Total:</span>
                      <strong className="subtotal-amount text-coral">
                        ₹{monthTotal.toLocaleString()}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Collapsible Month Table Content */}
                {!isCollapsed && (
                  <div className="table-responsive-box month-table-wrapper">
                    <table className="skool-data-table history-data-table">
                      <thead>
                        <tr>
                          <th style={{ width: "35%" }}>Expense Details</th>
                          <th style={{ width: "20%" }}>Category</th>
                          <th style={{ width: "15%" }}>Date Logged</th>
                          <th style={{ width: "15%", textAlign: "right" }}>Amount</th>
                          <th style={{ width: "15%", textAlign: "center" }}>Receipt / Audit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {list.map((e) => {
                          const meta = getCategoryMeta(e.category);
                          return (
                            <tr key={e._id} className="history-row-item">
                              <td>
                                <div className="expense-title-cell">
                                  <strong className="expense-title-text">{e.title || "Untitled Expense"}</strong>
                                  {e.note && (
                                    <span className="expense-note-snippet" title={e.note}>
                                      💬 {e.note}
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td>
                                <span className={meta.badgeClass}>
                                  <span className="cat-icon-emoji">{meta.icon}</span>
                                  <span>{e.category || "Other"}</span>
                                </span>
                              </td>
                              <td>
                                <span className="history-date-cell">
                                  {formatDate(e.date)}
                                </span>
                              </td>
                              <td style={{ textAlign: "right" }}>
                                <strong className="text-coral history-amount-text">
                                  ₹{Number(e.amount || 0).toLocaleString()}
                                </strong>
                              </td>
                              <td style={{ textAlign: "center" }}>
                                <button
                                  type="button"
                                  className="btn-view-receipt btn-3d-raised"
                                  onClick={() =>
                                    navigate("/student/receipt", {
                                      state: { expense: e },
                                    })
                                  }
                                  title="View digital transaction voucher"
                                >
                                  🔍 Details
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })
        )}

      </div>
    </Layout>
  );
};

export default History;
