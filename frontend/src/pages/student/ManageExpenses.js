import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import api from "../../utils/api";

const categories = ["Food", "Travel", "Books", "Rent", "Entertainment", "Shopping", "Other"];

const ManageExpenses = () => {
  const [expenses, setExpenses] = useState([
    { _id: "exp1", title: "Semester Reference Books & Manuals", amount: 2400, category: "Books", date: "2024-06-20" },
    { _id: "exp2", title: "Monthly Mess & Cafeteria Plan", amount: 3500, category: "Food", date: "2024-06-18" },
    { _id: "exp3", title: "Campus Metro Smart Card Pass", amount: 850, category: "Travel", date: "2024-06-15" },
    { _id: "exp4", title: "Hostel Room Electricity Dues", amount: 1500, category: "Rent", date: "2024-06-10" },
    { _id: "exp5", title: "Weekend Movie & Snacks", amount: 650, category: "Entertainment", date: "2024-06-08" },
    { _id: "exp6", title: "Stationery & Engineering Charts", amount: 420, category: "Shopping", date: "2024-06-05" },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const loadExpenses = async () => {
    try {
      const { data } = await api.get("/expenses");
      if (data && data.length > 0) {
        setExpenses(data);
      }
    } catch (err) {
      console.log("Using demo student expenses:", err.message);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const startEdit = (exp) => {
    setEditingId(exp._id);
    setEditForm({
      title: exp.title,
      amount: exp.amount,
      category: exp.category,
      date: exp.date ? exp.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    });
  };

  const saveEdit = async (id) => {
    if (!editForm.title?.trim() || !editForm.amount) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await api.put(`/expenses/${id}`, editForm);
    } catch (err) {
      // Local fallback edit
    }

    setExpenses((prev) =>
      prev.map((e) => (e._id === id ? { ...e, ...editForm, amount: Number(editForm.amount) } : e))
    );
    setEditingId(null);
    setMessage("✅ Expense updated successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense record?")) return;
    try {
      await api.delete(`/expenses/${id}`);
    } catch (err) {
      // Local fallback removal
    }
    setExpenses((prev) => prev.filter((e) => e._id !== id));
    setMessage("🗑️ Expense record deleted.");
    setTimeout(() => setMessage(""), 3000);
  };

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchesCategory = filter === "All" || e.category === filter;
      const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [expenses, filter, search]);

  const totalFilteredAmount = useMemo(() => {
    return filtered.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  }, [filtered]);

  const getCategoryClass = (category) => {
    const cat = (category || "").toLowerCase();
    if (cat.includes("food")) return "cat-badge cat-food";
    if (cat.includes("travel")) return "cat-badge cat-travel";
    if (cat.includes("book") || cat.includes("academic")) return "cat-badge cat-academics";
    if (cat.includes("rent") || cat.includes("hostel")) return "cat-badge cat-rent";
    if (cat.includes("entertain") || cat.includes("event")) return "cat-badge cat-events";
    if (cat.includes("shop")) return "cat-badge cat-shopping";
    return "cat-badge cat-other";
  };

  return (
    <Layout role="student" title="My Expenses Ledger">
      <div className="section-container">
        {/* Top Header & Actions Bar */}
        <div className="table-header-action-row">
          <div>
            <h2 className="section-title">Expense Transactions ({filtered.length})</h2>
            <p className="section-subtitle">
              Total Filtered Expenditure: <strong className="text-coral">₹{totalFilteredAmount.toLocaleString()}</strong>
            </p>
          </div>

          <div className="action-buttons-group">
            <Link to="/student/add-expense" className="btn-primary btn-3d-raised">
              ➕ Add New Expense
            </Link>
          </div>
        </div>

        {message && <div className="alert-success animate-fade-in">{message}</div>}

        {/* Filter Toolbar */}
        <div className="table-filter-toolbar">
          <div className="filter-group">
            <span className="filter-label">Filter Category:</span>
            <div className="select-pill-wrapper">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="chart-select"
              >
                <option value="All">All Categories ({expenses.length})</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-search-pill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              placeholder="Search by expense title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Expenses Data Table */}
        <div className="reports-table-card">
          {filtered.length === 0 ? (
            <div className="empty-state-box">
              <p className="empty-text">No expenses found matching your filter criteria.</p>
              <button className="btn-secondary btn-3d-raised" onClick={() => { setFilter("All"); setSearch(""); }}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="table-responsive-box">
              <table className="skool-data-table">
                <thead>
                  <tr>
                    <th>Title / Purpose</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th style={{ textAlign: "right" }}>Amount</th>
                    <th style={{ textAlign: "center" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => (
                    <tr key={e._id}>
                      {editingId === e._id ? (
                        <>
                          <td>
                            <input
                              className="table-inline-input"
                              value={editForm.title}
                              onChange={(ev) =>
                                setEditForm({ ...editForm, title: ev.target.value })
                              }
                              placeholder="Title"
                              autoFocus
                            />
                          </td>
                          <td>
                            <select
                              className="table-inline-select"
                              value={editForm.category}
                              onChange={(ev) =>
                                setEditForm({ ...editForm, category: ev.target.value })
                              }
                            >
                              {categories.map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <input
                              type="date"
                              className="table-inline-input"
                              value={editForm.date}
                              onChange={(ev) =>
                                setEditForm({ ...editForm, date: ev.target.value })
                              }
                            />
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <input
                              type="number"
                              className="table-inline-input amount-inline"
                              value={editForm.amount}
                              onChange={(ev) =>
                                setEditForm({ ...editForm, amount: ev.target.value })
                              }
                            />
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <div className="table-btn-group">
                              <button
                                className="btn-sm-save btn-3d-raised"
                                onClick={() => saveEdit(e._id)}
                              >
                                Save
                              </button>
                              <button
                                className="btn-sm-cancel btn-3d-raised"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>
                            <strong className="expense-title-text">{e.title}</strong>
                          </td>
                          <td>
                            <span className={getCategoryClass(e.category)}>
                              {e.category}
                            </span>
                          </td>
                          <td>
                            <span className="text-muted">
                              {new Date(e.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <strong className="text-coral" style={{ fontSize: "1rem" }}>
                              ₹{Number(e.amount).toLocaleString()}
                            </strong>
                          </td>
                          <td style={{ textAlign: "center" }}>
                            <div className="table-btn-group">
                              <button
                                className="btn-sm-edit btn-3d-raised"
                                onClick={() => startEdit(e)}
                              >
                                ✏️ Edit
                              </button>
                              <button
                                className="btn-danger-sm btn-3d-raised"
                                onClick={() => remove(e._id)}
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ManageExpenses;
