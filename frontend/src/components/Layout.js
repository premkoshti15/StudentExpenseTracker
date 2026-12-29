import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import api from "../utils/api";

const Layout = ({ role, title = "Dashboard", children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [cachedExpenses, setCachedExpenses] = useState([]);
  const searchBoxRef = useRef(null);
  const navigate = useNavigate();

  // Navigation pages list for quick search
  const studentPages = [
    { to: "/student/dashboard", title: "Dashboard", desc: "Overview, summary statistics & quick widgets", icon: "📊" },
    { to: "/student/manage-expenses", title: "My Expenses Ledger", desc: "View, edit, and organize logged expenses", icon: "💳" },
    { to: "/student/add-expense", title: "Add New Expense", desc: "Record a newly incurred expenditure", icon: "➕" },
    { to: "/student/budget", title: "Budget & Goals", desc: "Set monthly category limits and track health", icon: "🎯" },
    { to: "/student/analytics", title: "Visual Analytics", desc: "Charts, monthly breakdowns & visual trends", icon: "📈" },
    { to: "/student/history", title: "History Logs", desc: "Historical transactions grouped month by month", icon: "📜" },
    { to: "/student/profile", title: "Settings & Profile", desc: "Manage your academic profile and credentials", icon: "⚙️" },
  ];

  const adminPages = [
    { to: "/admin/dashboard", title: "Admin Dashboard", desc: "Institution-wide metrics & student overview", icon: "👑" },
    { to: "/admin/manage-students", title: "Student Information", desc: "Enrolled students directory & records", icon: "🎓" },
    { to: "/admin/all-expenses", title: "Front Office & Expenses", desc: "Campus-wide expenditure feed & auditing", icon: "🏛️" },
    { to: "/admin/analytics", title: "Visual Analytics", desc: "Aggregated financial visualizations", icon: "📈" },
    { to: "/admin/reports", title: "Reports & Leaderboard", desc: "Expense analysis and printable student reports", icon: "📄" },
    { to: "/admin/profile", title: "System Settings", desc: "Monty administrator configurations", icon: "⚙️" },
  ];

  const availablePages = role === "admin" ? adminPages : studentPages;

  // Load expenses for dynamic search matching
  useEffect(() => {
    let isMounted = true;
    const fetchSearchData = async () => {
      try {
        const { data } = await api.get("/expenses");
        if (isMounted && data && Array.isArray(data)) {
          setCachedExpenses(data);
        }
      } catch (err) {
        // Fallback to sample expenses if offline
        const fallback = [
          { _id: "exp1", title: "Semester Reference Books & Manuals", amount: 2400, category: "Books", date: "2024-06-20" },
          { _id: "exp2", title: "Monthly Mess & Cafeteria Plan", amount: 3500, category: "Food", date: "2024-06-18" },
          { _id: "exp3", title: "Campus Metro Smart Card Pass", amount: 850, category: "Travel", date: "2024-06-15" },
          { _id: "exp4", title: "Hostel Room Electricity Dues", amount: 1500, category: "Rent", date: "2024-06-10" },
          { _id: "exp5", title: "Weekend Movie & Snacks", amount: 650, category: "Entertainment", date: "2024-06-08" },
          { _id: "exp6", title: "Stationery & Engineering Charts", amount: 420, category: "Shopping", date: "2024-06-05" },
        ];
        if (isMounted) setCachedExpenses(fallback);
      }
    };
    fetchSearchData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered Navigation Pages
  const matchedPages = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return availablePages.filter(
      (p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    );
  }, [searchQuery, availablePages]);

  // Filtered Expenses
  const matchedExpenses = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return cachedExpenses
      .filter((e) => {
        const titleMatch = (e.title || "").toLowerCase().includes(q);
        const catMatch = (e.category || "").toLowerCase().includes(q);
        const amtMatch = String(e.amount || "").includes(q);
        return titleMatch || catMatch || amtMatch;
      })
      .slice(0, 5); // limit to top 5
  }, [searchQuery, cachedExpenses]);

  const hasResults = matchedPages.length > 0 || matchedExpenses.length > 0;

  // Handle Search Submission on Enter
  const handleSearchSubmit = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!searchQuery.trim()) return;

      setSearchFocused(false);
      if (role === "admin") {
        navigate(`/admin/all-expenses?search=${encodeURIComponent(searchQuery.trim())}`);
      } else {
        navigate(`/student/history?search=${encodeURIComponent(searchQuery.trim())}`);
      }
    } else if (e.key === "Escape") {
      setSearchFocused(false);
    }
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      setUserMenuOpen(false);
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="skool-layout-container">
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Sidebar */}
      <Sidebar
        role={role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Content Area */}
      <div className="skool-main-wrapper">
        {/* Top Navigation Bar */}
        <header className="skool-topbar">
          <div className="topbar-left">
            <button
              className="mobile-toggle-btn"
              onClick={(e) => {
                e.stopPropagation();
                setSidebarOpen(!sidebarOpen);
              }}
              title="Toggle Menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <h1 className="page-heading-title">{title}</h1>
          </div>

          <div className="topbar-right">
            {/* Functional Interactive Search Bar */}
            <div
              className={`topbar-search-box ${searchFocused ? "focused" : ""}`}
              ref={searchBoxRef}
              onClick={(e) => e.stopPropagation()}
            >
              <svg className="search-icon-svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>

              <input
                type="text"
                placeholder={role === "admin" ? "Search admin portal..." : "Search expenses, history, pages..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={handleSearchSubmit}
                className="topbar-search-input"
                aria-label="Universal search"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery("")}
                  title="Clear search"
                >
                  ✕
                </button>
              )}

              {/* Floating Live Search Results Palette */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="topbar-search-dropdown animate-fade-in">
                  <div className="search-dropdown-header">
                    <span>Search Results for "{searchQuery}"</span>
                    <span className="search-hint-kbd">Press ↵ Enter to view all</span>
                  </div>

                  {!hasResults ? (
                    <div className="search-no-results">
                      <p>No direct matches found for "{searchQuery}".</p>
                      <button
                        type="button"
                        className="btn-search-direct"
                        onClick={() => {
                          setSearchFocused(false);
                          navigate(
                            role === "admin"
                              ? `/admin/all-expenses?search=${encodeURIComponent(searchQuery)}`
                              : `/student/history?search=${encodeURIComponent(searchQuery)}`
                          );
                        }}
                      >
                        Search in {role === "admin" ? "All Expenses" : "History Logs"} →
                      </button>
                    </div>
                  ) : (
                    <div className="search-results-list">
                      {/* Navigable Pages Group */}
                      {matchedPages.length > 0 && (
                        <div className="search-result-group">
                          <div className="group-title">Portal Pages & Tools</div>
                          {matchedPages.map((page) => (
                            <div
                              key={page.to}
                              className="search-result-item"
                              onClick={() => {
                                setSearchFocused(false);
                                navigate(page.to);
                              }}
                            >
                              <span className="item-icon">{page.icon}</span>
                              <div className="item-body">
                                <span className="item-title">{page.title}</span>
                                <span className="item-desc">{page.desc}</span>
                              </div>
                              <span className="item-action-tag">Open →</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Matching Expenses Group */}
                      {matchedExpenses.length > 0 && (
                        <div className="search-result-group">
                          <div className="group-title">
                            Matching Transactions ({matchedExpenses.length})
                          </div>
                          {matchedExpenses.map((exp) => (
                            <div
                              key={exp._id}
                              className="search-result-item expense-result"
                              onClick={() => {
                                setSearchFocused(false);
                                navigate(
                                  role === "admin"
                                    ? `/admin/all-expenses?search=${encodeURIComponent(exp.title)}`
                                    : `/student/history?search=${encodeURIComponent(exp.title)}`
                                );
                              }}
                            >
                              <span className="item-icon">🧾</span>
                              <div className="item-body">
                                <span className="item-title">{exp.title}</span>
                                <div className="item-meta">
                                  <span className="item-cat-badge">{exp.category}</span>
                                  <span className="item-date">
                                    {exp.date ? new Date(exp.date).toLocaleDateString() : ""}
                                  </span>
                                </div>
                              </div>
                              <span className="item-amount">₹{Number(exp.amount).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Bottom Quick Search in History Banner */}
                      <div
                        className="search-dropdown-footer"
                        onClick={() => {
                          setSearchFocused(false);
                          navigate(
                            role === "admin"
                              ? `/admin/all-expenses?search=${encodeURIComponent(searchQuery)}`
                              : `/student/history?search=${encodeURIComponent(searchQuery)}`
                          );
                        }}
                      >
                        <span>
                          🔍 Open full query in {role === "admin" ? "All Expenses" : "History Logs"}
                        </span>
                        <span className="footer-arrow">→</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dark & Light Mode Toggle Switch */}
            <button
              className="theme-toggle-switch"
              onClick={toggleTheme}
              title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
              aria-label="Toggle theme"
            >
              <div className={`theme-switch-slider ${theme === "dark" ? "active-dark" : "active-light"}`}>
                <span className="theme-switch-icon sun-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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
                <span className="theme-switch-icon moon-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                </span>
                <div className="switch-thumb"></div>
              </div>
              <span className="theme-toggle-text">{theme === "dark" ? "Dark" : "Light"}</span>
            </button>

            {/* Profile Avatar Pill */}
            <div className="user-profile-menu-wrap" onClick={(e) => e.stopPropagation()}>
              <button
                className="user-profile-top-pill"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className="avatar-img-circle">
                  {(user?.name || (role === "admin" ? "Monty" : "User")).charAt(0).toUpperCase()}
                </div>
                <div className="user-top-info">
                  <span className="user-top-name">{user?.name || (role === "admin" ? "Monty" : "Student")}</span>
                  <span className="user-top-role">{role === "admin" ? "Admin" : "Student"}</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {userMenuOpen && (
                <div className="profile-dropdown-menu animate-fade-in">
                  <div className="user-dropdown-header">
                    <strong>{user?.name || (role === "admin" ? "Monty" : "Student")}</strong>
                    <span>{user?.email || (role === "admin" ? "monty@admin.com" : "student@school.edu")}</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link
                    to={role === "admin" ? "/admin/profile" : "/student/profile"}
                    className="dropdown-link"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    ⚙️ Settings & Profile
                  </Link>
                  <button
                    className="dropdown-link logout-opt"
                    onClick={() => {
                      logout();
                      navigate("/login");
                    }}
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="skool-page-body animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
