import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import BrandLogo from "../components/BrandLogo";

const Login = () => {
  const [roleTab, setRoleTab] = useState("student"); // 'student' or 'admin'
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Guarantee completely blank inputs at start and on tab switch
  useEffect(() => {
    setIdentifier("");
    setPassword("");
  }, [roleTab]);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const successNotice = location.state?.successMessage;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedId = identifier.trim();
    const cleanPsw = password;

    if (!trimmedId) {
      setError(`Please enter your ${roleTab === "admin" ? "admin username or email" : "student username or email"}.`);
      return;
    }

    if (!cleanPsw) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const data = await login(trimmedId, cleanPsw, roleTab);
      navigate(data.role === "admin" ? "/admin/dashboard" : "/student/dashboard");
    } catch (err) {
      setError(err.message || "Invalid credentials. Please verify your username and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = (newRole) => {
    setRoleTab(newRole);
    setError("");
  };

  return (
    <div className="login-page-wrapper">
      {/* Dynamic Background Mesh */}
      <div className="login-bg-glow glow-1"></div>
      <div className="login-bg-glow glow-2"></div>

      <div className="login-card-container animate-fade-in">
        {/* Card Header Bar */}
        <div className="login-card-topbar">
          <BrandLogo
            size="md"
            badgeText={roleTab === "admin" ? "Admin Portal" : "Student Portal"}
            to="/login"
          />
          {/* Dashboard-style Light & Dark Mode Toggle */}
          <button
            type="button"
            className="theme-toggle-switch"
            onClick={toggleTheme}
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            aria-label="Toggle theme"
          >
            <div
              className={`theme-switch-slider ${theme === "dark" ? "active-dark" : "active-light"
                }`}
            >
              {/* Sun icon */}
              <span className="theme-switch-icon sun-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              </span>

              {/* Moon icon */}
              <span className="theme-switch-icon moon-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </span>

              {/* Moving toggle button */}
              <div className="switch-thumb"></div>
            </div>

            <span className="theme-toggle-text">
              {theme === "dark" ? "Dark" : "Light"}
            </span>
          </button>
        </div>

        {/* Title & Subtitle */}
        <div className="login-heading-group">
          <h1 className="login-main-title">Sign In</h1>
          <p className="login-sub-title">Select your portal and enter your credentials</p>
        </div>

        {/* Success Alert */}
        {successNotice && (
          <div className="login-alert alert-success animate-fade-in">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>{successNotice}</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="login-alert alert-danger animate-shake">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Role Toggle Selector */}
        <div className="login-role-selector">
          <button
            type="button"
            className={`role-select-pill ${roleTab === "admin" ? "active-admin" : ""}`}
            onClick={() => handleRoleChange("admin")}
          >
            <span className="role-pill-icon">👑</span>
            <span className="role-pill-name">Administrator</span>
          </button>
          <button
            type="button"
            className={`role-select-pill ${roleTab === "student" ? "active-student" : ""}`}
            onClick={() => handleRoleChange("student")}
          >
            <span className="role-pill-icon">🎓</span>
            <span className="role-pill-name">Student Portal</span>
          </button>
        </div>

        {/* Login Form */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
          autoComplete="off"
          noValidate
        >
          {/* Username / Email Field */}
          <div className="login-input-group">
            <label className="login-label">
              {roleTab === "admin" ? "Admin Identifier" : "Username or Email"} <span className="req-dot">*</span>
            </label>
            <div className="login-input-wrapper">
              <span className="login-field-icon">
                {roleTab === "admin" ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
              </span>
              <input
                type="text"
                className="login-input-box"
                placeholder={
                  roleTab === "admin"
                    ? "Enter admin username or email"
                    : "Enter student username or email"
                }
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (error) setError("");
                }}
                autoComplete="off"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="login-input-group">
            <label className="login-label">
              Password <span className="req-dot">*</span>
            </label>
            <div className="login-input-wrapper">
              <span className="login-field-icon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                className="login-input-box password-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="login-password-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
                tabIndex="-1"
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            className={`login-submit-btn ${roleTab === "admin" ? "admin-gradient" : "student-gradient"}`}
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <span className="btn-loading-content">
                <span className="login-btn-spinner"></span> Authenticating...
              </span>
            ) : (
              <span>
                {roleTab === "admin" ? "Enter Administrator Portal →" : "Sign In to Student Portal →"}
              </span>
            )}
          </button>

          {/* Footer Navigation */}
          <div className="login-card-footer">
            <span className="footer-prompt-text">Don't have an account yet?</span>
            <Link to="/register" className="login-switch-link">
              <span>Create New Student Account</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
