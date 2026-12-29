import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import BrandLogo from "../components/BrandLogo";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const validateForm = () => {
    if (!form.name.trim() || form.name.trim().length < 3) {
      setError("Please enter your full legal name (minimum 3 characters).");
      return false;
    }

    // Guard: Prevent registering with admin credentials
    if (
      form.name.trim().toLowerCase() === "monty" ||
      form.email.trim().toLowerCase() === "monty@admin.com"
    ) {
      setError("This username or email is reserved by system administration.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      setError("Please provide a valid institutional or personal email address (e.g. user@school.edu).");
      return false;
    }

    if (!form.password || form.password.length < 6) {
      setError("Security password must be at least 6 characters in length.");
      return false;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password confirmation does not match. Please re-enter your password.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    setLoading(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        college: form.college.trim(),
        role: "student",
      });

      setSuccess("Your student account has been registered successfully! Redirecting to login portal...");
      setTimeout(() => {
        navigate("/login", {
          state: {
            successMessage: "Account created successfully! Please sign in with your credentials to access your student ledger.",
          },
        });
      }, 1300);
    } catch (err) {
      setError(err.message || "Registration failed. Please review your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Password strength score
  const getPasswordStrength = () => {
    const p = form.password;
    if (!p) return { label: "", percent: 0, color: "" };
    let score = 0;
    if (p.length >= 6) score += 25;
    if (p.length >= 10) score += 25;
    if (/[0-9]/.test(p)) score += 25;
    if (/[^A-Za-z0-9]/.test(p)) score += 25;

    if (score <= 25) return { label: "Weak", percent: 25, color: "#ef4444" };
    if (score <= 50) return { label: "Fair", percent: 50, color: "#f59e0b" };
    if (score <= 75) return { label: "Good", percent: 75, color: "#3b82f6" };
    return { label: "Strong", percent: 100, color: "#10b981" };
  };

  const strength = getPasswordStrength();

  return (
    <div className="login-page-wrapper">
      {/* Dynamic Ambient Background Elements */}
      <div className="login-bg-glow glow-1"></div>
      <div className="login-bg-glow glow-2"></div>

      <div className="auth-container-box register-wide-box animate-fade-in">
        {/* Top Header Bar */}
        <div className="login-card-topbar">
          <BrandLogo
            size="md"
            badgeText="Student Portal"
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

        <div className="login-heading-group">
          <h1 className="login-main-title">Student Registration</h1>
          <p className="login-sub-title">Create your personal student expense tracking account</p>
        </div>
        {/* Error Alert */}
        {error && (
          <div className="auth-error-alert classic-error-alert animate-shake">
            <div className="alert-icon-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="alert-content">
              <strong>Registration Notice</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="auth-success-alert animate-fade-in">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <div>
              <strong>Enrolled Successfully</strong>
              <p>{success}</p>
            </div>
          </div>
        )}

        <form className="auth-form-grid classic-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form-fields-grid">
            {/* Full Name */}
            <div className="auth-field-group">
              <label>Full Student Name <span className="req-star">*</span></label>
              <div className="classic-input-wrapper">
                <span className="input-adornment-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  name="name"
                  type="text"
                  className="classic-input"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="auth-field-group">
              <label>Email Address <span className="req-star">*</span></label>
              <div className="classic-input-wrapper">
                <span className="input-adornment-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  name="email"
                  type="email"
                  className="classic-input"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* College or Department (Spans full width for clean symmetry) */}
            <div className="auth-field-group full-width-field">
              <label>College or Department</label>
              <div className="classic-input-wrapper">
                <span className="input-adornment-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4 8 4v14" />
                    <path d="M9 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    <path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5" />
                  </svg>
                </span>
                <input
                  name="college"
                  type="text"
                  className="classic-input"
                  placeholder="Enter your college, department, or university"
                  value={form.college}
                  onChange={handleChange}
                  autoComplete="organization"
                />
              </div>
            </div>

            {/* Password */}
            <div className="auth-field-group">
              <label>Create Password <span className="req-star">*</span></label>
              <div className="classic-input-wrapper">
                <span className="input-adornment-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="classic-input"
                  placeholder="Minimum 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="btn-toggle-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Hide password" : "Show password"}
                  tabIndex="-1"
                >
                  {showPassword ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {/* Strength meter bar */}
              {form.password && (
                <div className="classic-strength-meter">
                  <div className="meter-track">
                    <div
                      className="meter-fill"
                      style={{ width: `${strength.percent}%`, backgroundColor: strength.color }}
                    ></div>
                  </div>
                  <span className="meter-label" style={{ color: strength.color }}>
                    Password: {strength.label}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="auth-field-group">
              <label>Confirm Password <span className="req-star">*</span></label>
              <div className="classic-input-wrapper">
                <span className="input-adornment-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <input
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  className="classic-input"
                  placeholder="Repeat password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>
              {form.confirmPassword && form.password !== form.confirmPassword && (
                <span className="classic-field-warning">Passwords do not match</span>
              )}
            </div>
          </div>

          <button
            className="btn-auth-submit classic-btn-primary btn-sapphire"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-text">
                <span className="classic-spinner"></span> Enrolling Student...
              </span>
            ) : (
              <span>Complete Student Enrollment →</span>
            )}
          </button>

          <div className="classic-auth-footer">
            <span className="footer-lead-text">Already have an active account?</span>
            <Link to="/login" className="classic-register-link">
              <span>Sign In to Student or Admin Portal</span>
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

export default Register;
