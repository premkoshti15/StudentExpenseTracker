import { useEffect, useState, useMemo } from "react";
import Layout from "../../components/Layout";
import api from "../../utils/api";

const AllExpenses = () => {
  const [expenses, setExpenses] = useState([
    { _id: "e1", user: { _id: "s1", name: "Aarav Sharma", email: "aarav.sharma@campus.edu", college: "Computer Science" }, title: "Engineering Lab Manuals & Kits", category: "Academics", amount: 1800, date: "2024-06-21" },
    { _id: "e2", user: { _id: "s1", name: "Aarav Sharma", email: "aarav.sharma@campus.edu", college: "Computer Science" }, title: "Hostel Internet & WiFi Plan", category: "Hostel / Rent", amount: 1200, date: "2024-06-15" },
    { _id: "e3", user: { _id: "s1", name: "Aarav Sharma", email: "aarav.sharma@campus.edu", college: "Computer Science" }, title: "Cafeteria Meal Subscriptions", category: "Food & Dining", amount: 3400, date: "2024-06-10" },

    { _id: "e4", user: { _id: "s2", name: "Priya Patel", email: "priya.patel@campus.edu", college: "Mechanical Engg" }, title: "Hostel Electricity & Maintenance Dues", category: "Hostel / Rent", amount: 3200, date: "2024-06-20" },
    { _id: "e5", user: { _id: "s2", name: "Priya Patel", email: "priya.patel@campus.edu", college: "Mechanical Engg" }, title: "AutoCAD & SolidWorks License", category: "Academics", amount: 4500, date: "2024-06-12" },
    { _id: "e6", user: { _id: "s2", name: "Priya Patel", email: "priya.patel@campus.edu", college: "Mechanical Engg" }, title: "College Bus Pass Recharge", category: "Travel", amount: 1100, date: "2024-06-08" },

    { _id: "e7", user: { _id: "s3", name: "Rohan Gupta", email: "rohan.gupta@campus.edu", college: "Information Tech" }, title: "Campus Cafeteria Recharge", category: "Food & Dining", amount: 2500, date: "2024-06-19" },
    { _id: "e8", user: { _id: "s3", name: "Rohan Gupta", email: "rohan.gupta@campus.edu", college: "Information Tech" }, title: "Data Structures Reference Textbooks", category: "Academics", amount: 1950, date: "2024-06-14" },

    { _id: "e9", user: { _id: "s4", name: "Sneha Reddy", email: "sneha.reddy@campus.edu", college: "Civil Engg" }, title: "Metro Smart Card Monthly Pass", category: "Travel", amount: 950, date: "2024-06-18" },
    { _id: "e10", user: { _id: "s4", name: "Sneha Reddy", email: "sneha.reddy@campus.edu", college: "Civil Engg" }, title: "Surveying Lab Field Equipment", category: "Academics", amount: 2800, date: "2024-06-11" },

    { _id: "e11", user: { _id: "s5", name: "Karan Singh", email: "karan.singh@campus.edu", college: "Electronics" }, title: "Robotics Microcontroller Kit", category: "Academics", amount: 4500, date: "2024-06-17" },
    { _id: "e12", user: { _id: "s5", name: "Karan Singh", email: "karan.singh@campus.edu", college: "Electronics" }, title: "Sports & Badminton Court Pass", category: "Events & Other", amount: 800, date: "2024-06-05" },
  ]);

  const [selectedStudent, setSelectedStudent] = useState("Aarav Sharma");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/admin/expenses?limit=300")
      .then(({ data }) => {
        if (data && data.length > 0) {
          setExpenses(data);
          const firstStudent = data[0]?.user?.name;
          if (firstStudent) setSelectedStudent(firstStudent);
        }
      })
      .catch((err) => console.log("Using rich demo student expenses:", err.message));
  }, []);

  // Group expenses by student
  const studentsMap = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      const studentName = e.user?.name || "Campus Student";
      if (!map[studentName]) {
        map[studentName] = {
          name: studentName,
          email: e.user?.email || `${studentName.toLowerCase().replace(/\s+/g, ".")}@campus.edu`,
          college: e.user?.college || "General Campus",
          items: [],
          total: 0,
        };
      }
      map[studentName].items.push(e);
      map[studentName].total += (e.amount || 0);
    });
    return map;
  }, [expenses]);

  const studentList = useMemo(() => Object.values(studentsMap), [studentsMap]);

  const filteredStudents = useMemo(() => {
    return studentList.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.college.toLowerCase().includes(search.toLowerCase())
    );
  }, [studentList, search]);

  const activeStudentData = studentsMap[selectedStudent] || studentList[0];

  const getCategoryClass = (category) => {
    const cat = (category || "").toLowerCase();
    if (cat.includes("food")) return "cat-badge cat-food";
    if (cat.includes("travel")) return "cat-badge cat-travel";
    if (cat.includes("book") || cat.includes("academic")) return "cat-badge cat-academics";
    if (cat.includes("rent") || cat.includes("hostel")) return "cat-badge cat-rent";
    if (cat.includes("entertain") || cat.includes("event")) return "cat-badge cat-events";
    return "cat-badge cat-other";
  };

  return (
    <Layout role="admin" title="Front Office & Student Expenses Explorer">
      <div className="section-container">
        {/* Header & Search */}
        <div className="table-header-action-row">
          <div>
            <h2 className="section-title">Students Expense Directory</h2>
            <p className="section-subtitle">Click on any student's name below to view their complete expense breakdown</p>
          </div>

          <div className="table-search-pill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              placeholder="Search student names..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* STEP 1: STUDENTS LIST WITH 3D RAISED CARDS & 3D HOVER EFFECT */}
        <div className="students-3d-grid">
          {filteredStudents.map((st) => {
            const isSelected = selectedStudent === st.name;
            return (
              <div
                key={st.name}
                className={`student-3d-card ${isSelected ? "selected-3d" : ""}`}
                onClick={() => setSelectedStudent(st.name)}
              >
                <div className="student-3d-top">
                  <div className="avatar-3d-bubble">
                    {st.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="student-3d-meta">
                    <h3 className="student-3d-name">{st.name}</h3>
                    <span className="student-3d-college">{st.college}</span>
                  </div>
                </div>

                <div className="student-3d-bottom">
                  <div className="student-stat-pill">
                    <span className="lbl">Records</span>
                    <span className="val">{st.items.length}</span>
                  </div>
                  <div className="student-stat-pill amount-pill">
                    <span className="lbl">Total Spent</span>
                    <span className="val-coral">₹{st.total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="click-view-hint">
                  <span>{isSelected ? "✓ Currently Viewing" : "👉 Click to view expenses"}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* STEP 2: DETAILED EXPENSE BREAKDOWN FOR SELECTED STUDENT */}
        {activeStudentData && (
          <div className="student-detail-panel animate-fade-in">
            <div className="detail-panel-header">
              <div className="detail-student-header-info">
                <div className="avatar-lg-circle">
                  {activeStudentData.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="detail-name-heading">{activeStudentData.name}'s Expense Ledger</h3>
                  <div className="detail-sub-row">
                    <span>📧 {activeStudentData.email}</span>
                    <span>🏛️ {activeStudentData.college}</span>
                    <span className="badge-count">{activeStudentData.items.length} Recorded Transactions</span>
                  </div>
                </div>
              </div>

              <div className="detail-total-badge">
                <span className="lbl">Cumulative Expenses</span>
                <span className="amount">₹{activeStudentData.total.toLocaleString()}</span>
              </div>
            </div>

            {/* Expenses Table */}
            <div className="table-responsive-box">
              <table className="skool-data-table">
                <thead>
                  <tr>
                    <th>Title / Purpose</th>
                    <th>Category</th>
                    <th>Transaction Date</th>
                    <th style={{ textAlign: "right" }}>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {activeStudentData.items.map((exp, idx) => (
                    <tr key={exp._id || idx} className="expense-row-item">
                      <td>
                        <strong className="expense-title-text">{exp.title}</strong>
                      </td>
                      <td>
                        <span className={getCategoryClass(exp.category)}>
                          {exp.category}
                        </span>
                      </td>
                      <td>
                        <span className="text-muted">
                          {new Date(exp.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <span className="expense-amount-val">₹{exp.amount?.toLocaleString()}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AllExpenses;
