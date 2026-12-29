import React from "react";
import { Link } from "react-router-dom";

/**
 * Premium BrandLogo component for Skool Time
 * Represents academic excellence (mortarboard cap) + smart tracking (clock chronometer & financial momentum)
 */
const BrandLogo = ({
  size = "md", // "sm", "md", "lg"
  showText = true,
  badgeText = "Student Portal",
  to = null,
  className = "",
}) => {
  const sizeMap = {
    sm: { box: 34, font: "1.08rem", badge: "0.64rem" },
    md: { box: 42, font: "1.28rem", badge: "0.70rem" },
    lg: { box: 50, font: "1.50rem", badge: "0.78rem" },
  };

  const { box, font, badge } = sizeMap[size] || sizeMap.md;

  const content = (
    <div className={`skool-brand-component ${className}`}>
      {/* Brand Icon SVG Emblem */}
      <div className="brand-icon-wrapper" style={{ width: box, height: box }}>
        <svg
          width={box}
          height={box}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="brand-svg-symbol"
        >
          <defs>
            {/* Deep Obsidian-Sapphire Radial/Linear Base */}
            <linearGradient id="skool_logo_bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#080c16" />
            </linearGradient>

            {/* Glowing Accent Border Gradient */}
            <linearGradient id="skool_logo_border" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            {/* Radiant Academic Gold Cap */}
            <linearGradient id="skool_cap_gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            <linearGradient id="skool_cap_side" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>

            {/* Chronometer Orbital Time Track */}
            <linearGradient id="skool_time_orbit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            {/* Sparkle Gradient */}
            <linearGradient id="skool_star_spark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>

            {/* Subtle Drop Glow */}
            <filter id="skool_cap_glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="1.8" floodColor="#f59e0b" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Rounded Squircle Emblem Frame */}
          <rect
            x="2.5"
            y="2.5"
            width="43"
            height="43"
            rx="13"
            fill="url(#skool_logo_bg)"
            stroke="url(#skool_logo_border)"
            strokeWidth="1.5"
          />

          {/* Ambient Inner Orb Glow */}
          <circle cx="24" cy="24" r="16" fill="rgba(56, 189, 248, 0.07)" />

          {/* Orbital Time Ticks / Chronometer Dial */}
          <ellipse
            cx="24"
            cy="27"
            rx="13.5"
            ry="10.5"
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.1"
            strokeDasharray="2 3"
            transform="rotate(-12 24 27)"
          />

          {/* Glowing Speed & Time Arc */}
          <path
            d="M 12 33 C 15 39, 31 39, 37 31 C 40 26, 38 19, 31 17"
            fill="none"
            stroke="url(#skool_time_orbit)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Clock Dial Center & Hands (pointing to precision / upward growth) */}
          <circle cx="24" cy="27" r="2.2" fill="#ffffff" />
          <line
            x1="24"
            y1="27"
            x2="19"
            y2="23"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="24"
            y1="27"
            x2="31"
            y2="22"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Academic Mortarboard Cap (Skool Element) with 3D Bevels */}
          <polygon
            points="24,8 37,14 24,20 11,14"
            fill="url(#skool_cap_gold)"
            filter="url(#skool_cap_glow)"
            stroke="#fef08a"
            strokeWidth="0.8"
          />
          {/* Isometric Depth Edges */}
          <polygon points="11,14 24,20 24,21.5 11,15.5" fill="url(#skool_cap_side)" />
          <polygon points="37,14 24,20 24,21.5 37,15.5" fill="#b45309" />

          {/* Lower Skull Cap Underneath */}
          <path
            d="M 17 18 V 21 C 17 23.8 24 25.8 24 25.8 C 24 25.8 31 23.8 31 21 V 18"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Golden Tassel & Cap Center Button */}
          <circle cx="24" cy="14" r="1.4" fill="#fef08a" />
          <path
            d="M 24 14 Q 16 14 11 15.5 Q 8 18 8 22"
            fill="none"
            stroke="#fde047"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="8" cy="22.5" r="1.5" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.6" />

          {/* Financial Momentum / Excellence Sparkle */}
          <path
            d="M 37 7.5 L 38 9 L 40 10 L 38 11 L 37 12.5 L 36 11 L 34 10 L 36 9 Z"
            fill="url(#skool_star_spark)"
          />
        </svg>
      </div>

      {/* Brand Typography & Badge */}
      {showText && (
        <div className="brand-text-container">
          <div className="brand-name-row" style={{ fontSize: font }}>
            <span className="brand-name-skool">Skool</span>
            <span className="brand-name-time">Time</span>
          </div>
          {badgeText && (
            <span className="brand-badge-pill" style={{ fontSize: badge }}>
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="brand-link-wrapper" title="Skool Time Dashboard">
        {content}
      </Link>
    );
  }

  return content;
};

export default BrandLogo;
