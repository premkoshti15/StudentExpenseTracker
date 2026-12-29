import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import Sticker from "../../components/Sticker";
import api from "../../utils/api";

const categories = ["Food", "Travel", "Books", "Rent", "Entertainment", "Shopping", "Other"];

const AddExpense = () => {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
    note: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/expenses", form);
      setMessage("Expense added successfully!");
      setTimeout(() => navigate("/student/manage-expenses"), 800);
    } catch (err) {
      setMessage("Failed to add expense: " + (err.response?.data?.message || ""));
    }
  };

  return (
    <Layout role="student" title="Add Expense">
      <div className="card form-card">
        {message && <div className="alert-info">{message}</div>}
        <form onSubmit={handleSubmit} className="grid-form">
          <div>
            <label>Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="e.g. Lunch at canteen"
            />
          </div>
          <div>
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              required
              min="0"
            />
          </div>
          <div>
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} />
          </div>
          <div className="full-width">
            <label>Note</label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Optional note"
            />
          </div>
          <button className="btn-primary full-width" type="submit" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            <Sticker name="plus" size={22} />
            <span>Add Expense</span>
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AddExpense;
