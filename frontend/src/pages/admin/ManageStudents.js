import { useEffect, useState, useMemo } from "react";
import Layout from "../../components/Layout";
import api from "../../utils/api";

const ManageStudents = () => {
  const [students, setStudents] = useState([
    { _id: "s1", name: "Aarav Sharma", email: "aarav.sharma@campus.edu", college: "Computer Science", createdAt: "2024-01-15" },
    { _id: "s2", name: "Priya Patel", email: "priya.patel@campus.edu", college: "Mechanical Engg", createdAt: "2024-02-10" },
    { _id: "s3", name: "Rohan Gupta", email: "rohan.gupta@campus.edu", college: "Information Tech", createdAt: "2024-03-01" },
    { _id: "s4", name: "Sneha Reddy", email: "sneha.reddy@campus.edu", college: "Civil Engg", createdAt: "2024-03-18" },
    { _id: "s5", name: "Karan Singh", email: "karan.singh@campus.edu", college: "Electronics", createdAt: "2024-04-12" },
  ]);
  const [search, setSearch] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/admin/students");
      if (data && data.length > 0) setStudents(data);
    } catch (err) {
      console.log("Using demo students dataset:", err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to remove this student record?")) return;
    try {
      await api.delete(`/admin/students/${id}`);
    } catch (e) {
      // Local removal
    }
    setStudents((prev) => prev.filter((s) => s._id !== id));
  };

  const filtered = useMemo(
    () =>
      students.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.email.toLowerCase().includes(search.toLowerCase()) ||
          (s.college || "").toLowerCase().includes(search.toLowerCase())
      ),
    [students, search]
  );

  return (
    <Layout role="admin" title="Student Directory & Information">
      <div className="section-container">
        <div className="table-header-action-row">
          <div>
            <h2 className="section-title">Enrolled Students ({filtered.length})</h2>
            <p className="section-subtitle">Manage campus accounts, colleges, and permissions</p>
          </div>
          <div className="table-search-pill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              placeholder="Search by student name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="reports-table-card">
          <div className="table-responsive-box">
            <table className="skool-data-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email Address</th>
                  <th>Department / College</th>
                  <th>Registered Date</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s._id}>
                    <td>
                      <div className="table-student-info">
                        <div className="avatar-mini-circle">
                          {s.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{s.name}</strong>
                      </div>
                    </td>
                    <td><span className="text-muted">{s.email}</span></td>
                    <td>
                      <span className="badge-pill">{s.college || "General Campus"}</span>
                    </td>
                    <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                    <td style={{ textAlign: "center" }}>
                      <button
                        className="btn-danger-sm"
                        onClick={() => remove(s._id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ManageStudents;
