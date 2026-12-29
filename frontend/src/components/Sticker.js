import React from "react";

const stickers = {
  cap: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#cap-bg)" />
      <path d="M18 9L6 15.5L18 22L30 15.5L18 9Z" fill="url(#cap-top)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.4))" />
      <path d="M11 18.2V23C11 25.5 14.1 27.5 18 27.5C21.9 27.5 25 25.5 25 23V18.2L18 22L11 18.2Z" fill="url(#cap-base)" />
      <path d="M28 17.5V24.5C28 25.3 27.3 26 26.5 26C25.7 26 25 25.3 25 24.5V17" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="26.5" cy="25" r="1.5" fill="#f59e0b" />
      <defs>
        <linearGradient id="cap-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ff4b2b" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="cap-top" x1="6" y1="9" x2="30" y2="22">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="cap-base" x1="11" y1="18" x2="25" y2="27">
          <stop stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
    </svg>
  ),
  dashboard: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#dash-bg)" />
      <rect x="9" y="9" width="7.5" height="7.5" rx="3" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <rect x="19.5" y="9" width="7.5" height="7.5" rx="3" fill="#ffffff" fillOpacity="0.85" />
      <rect x="9" y="19.5" width="7.5" height="7.5" rx="3" fill="#ffffff" fillOpacity="0.85" />
      <rect x="19.5" y="19.5" width="7.5" height="7.5" rx="3" fill="#ffffff" />
      <defs>
        <linearGradient id="dash-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ff4b2b" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#plus-bg)" />
      <rect x="16" y="9" width="4" height="18" rx="2" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <rect x="9" y="16" width="18" height="4" rx="2" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <defs>
        <linearGradient id="plus-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#10b981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  ),
  manage: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#manage-bg)" />
      <rect x="9" y="8" width="18" height="20" rx="4" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <rect x="13" y="13" width="10" height="2" rx="1" fill="#ff4b2b" />
      <rect x="13" y="17" width="10" height="2" rx="1" fill="#94a3b8" />
      <rect x="13" y="21" width="6" height="2" rx="1" fill="#94a3b8" />
      <path d="M22 21L26 17L27 18L23 22L22 21Z" fill="#f59e0b" />
      <defs>
        <linearGradient id="manage-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  ),
  budget: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#budget-bg)" />
      <path d="M8 13C8 10.8 9.8 9 12 9H24C26.2 9 28 10.8 28 13V23C28 25.2 26.2 27 24 27H12C9.8 27 8 25.2 8 23V13Z" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <circle cx="18" cy="18" r="4.5" fill="#f59e0b" />
      <text x="18" y="21.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">₹</text>
      <defs>
        <linearGradient id="budget-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#f59e0b" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
      </defs>
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#analytics-bg)" />
      <rect x="9" y="19" width="4" height="8" rx="1.5" fill="#ffffff" />
      <rect x="16" y="13" width="4" height="14" rx="1.5" fill="#ffffff" />
      <rect x="23" y="8" width="4" height="19" rx="1.5" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <path d="M10 14L17 10L24 6" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
      <defs>
        <linearGradient id="analytics-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#06b6d4" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  ),
  history: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#history-bg)" />
      <circle cx="18" cy="18" r="10" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <path d="M18 12V18L22 20" stroke="#ff4b2b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="history-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ec4899" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  ),
  profile: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#profile-bg)" />
      <circle cx="18" cy="14" r="5" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <path d="M10 26C10 22.5 13.5 20.5 18 20.5C22.5 20.5 26 22.5 26 26" fill="#ffffff" />
      <defs>
        <linearGradient id="profile-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#ff416c" />
        </linearGradient>
      </defs>
    </svg>
  ),
  students: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#stud-bg)" />
      <circle cx="14" cy="13" r="3.5" fill="#ffffff" />
      <path d="M8 23C8 20.5 10.5 19 14 19C17.5 19 20 20.5 20 23" fill="#ffffff" />
      <circle cx="22" cy="15" r="3" fill="#fde047" />
      <path d="M18 24C18 22 20 20.8 22.5 20.8C25 20.8 27 22 27 24" fill="#fde047" />
      <defs>
        <linearGradient id="stud-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ff4b2b" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
    </svg>
  ),
  report: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#rep-bg)" />
      <rect x="9" y="7" width="18" height="22" rx="3.5" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <circle cx="18" cy="16" r="4.5" fill="#ff4b2b" />
      <path d="M18 16L21.5 14A4.5 4.5 0 0 0 18 11.5V16Z" fill="#fbbf24" />
      <rect x="12" y="23" width="12" height="2" rx="1" fill="#cbd5e1" />
      <defs>
        <linearGradient id="rep-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#f43f5e" />
          <stop offset="1" stopColor="#ff4b2b" />
        </linearGradient>
      </defs>
    </svg>
  ),
  wallet: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#wal-bg)" />
      <rect x="7" y="10" width="22" height="16" rx="4" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <rect x="19" y="14" width="10" height="8" rx="2" fill="#ff4b2b" />
      <circle cx="24" cy="18" r="1.5" fill="#ffffff" />
      <defs>
        <linearGradient id="wal-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ff416c" />
          <stop offset="1" stopColor="#ff4b2b" />
        </linearGradient>
      </defs>
    </svg>
  ),
  receipt: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#rec-bg)" />
      <path d="M10 8H26V27L22 25L18 27L14 25L10 27V8Z" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <rect x="13" y="12" width="10" height="2" rx="1" fill="#ff4b2b" />
      <rect x="13" y="16" width="10" height="2" rx="1" fill="#94a3b8" />
      <rect x="13" y="20" width="6" height="2" rx="1" fill="#94a3b8" />
      <defs>
        <linearGradient id="rec-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#06b6d4" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
      </defs>
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#tag-bg)" />
      <path d="M10 18L18 10H26V18L18 26L10 18Z" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <circle cx="22" cy="14" r="2" fill="#ff4b2b" />
      <defs>
        <linearGradient id="tag-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#f59e0b" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
    </svg>
  ),
  trophy: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#trophy-bg)" />
      <path d="M12 9H24V16C24 19.3 21.3 22 18 22C14.7 22 12 19.3 12 16V9Z" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <path d="M12 12H8C7.4 12 7 12.4 7 13C7 15.5 8.7 17.5 11 17.9V12H12Z" fill="#fde047" />
      <path d="M24 12H28C28.6 12 29 12.4 29 13C29 15.5 27.3 17.5 25 17.9V12H24Z" fill="#fde047" />
      <rect x="16" y="22" width="4" height="4" fill="#cbd5e1" />
      <rect x="13" y="26" width="10" height="2" rx="1" fill="#ffffff" />
      <defs>
        <linearGradient id="trophy-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
      </defs>
    </svg>
  ),
  fire: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#fire-bg)" />
      <path d="M18 7C18 7 21 11 21 14C21 15 20.5 16 19.5 16.5C21 17 23 18.5 23 21.5C23 24.5 20.8 27 18 27C15.2 27 13 24.5 13 21.5C13 18 16 14 16 14C16 14 15 13 15 11.5C15 9.5 18 7 18 7Z" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
      <path d="M18 19C18 19 19.5 20.5 19.5 22C19.5 23.5 18.5 24.5 18 24.5C17.5 24.5 16.5 23.5 16.5 22C16.5 20.5 18 19 18 19Z" fill="#ff4b2b" />
      <defs>
        <linearGradient id="fire-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ff416c" />
          <stop offset="1" stopColor="#ff4b2b" />
        </linearGradient>
      </defs>
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="url(#log-bg)" />
      <path d="M15 11H11C9.9 11 9 11.9 9 13V23C9 24.1 9.9 25 11 25H15" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M21 14L25 18L21 22" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 18H14" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <defs>
        <linearGradient id="log-bg" x1="0" y1="0" x2="36" y2="36">
          <stop stopColor="#ef4444" />
          <stop offset="1" stopColor="#991b1b" />
        </linearGradient>
      </defs>
    </svg>
  ),
};

const Sticker = ({ name, size = 26, className = "" }) => {
  const icon = stickers[name] || stickers.fire;
  return (
    <span
      className={`sticker-badge ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: `${size}px`,
        height: `${size}px`,
        verticalAlign: "middle",
        flexShrink: 0,
        filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.35))",
        transition: "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      {icon}
    </span>
  );
};

export default Sticker;
