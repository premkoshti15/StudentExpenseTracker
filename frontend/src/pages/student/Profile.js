import { useState } from "react";
import Layout from "../../components/Layout";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    college: user?.college || "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put("/auth/me", form);
      updateUser(data);
      setMessage("✅ Profile updated successfully!");
      setForm({ ...form, password: "" });
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.message || "Update failed"));
    }
  };

  return (
    <Layout role="student" title="My Profile">
      <div className="card form-card">
        <div className="profile-header">
          <div className="avatar avatar-lg">{user?.name?.charAt(0).toUpperCase()}</div>
          <div>
            <h3>{user?.name}</h3>
            <p className="empty-text">{user?.email}</p>
          </div>
        </div>

        {message && <div className="alert-info">{message}</div>}

        <form onSubmit={handleSubmit} className="grid-form" style={{ marginTop: "1rem" }}>
          <div>
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} />
          </div>
          <div>
            <label>College</label>
            <input name="college" value={form.college} onChange={handleChange} />
          </div>
          <div className="full-width">
            <label>New Password (leave blank to keep current)</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
          </div>
          <button className="btn-primary full-width" type="submit">
            💾 Save Changes
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default Profile;
