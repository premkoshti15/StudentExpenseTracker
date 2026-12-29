import { useState } from "react";

// ==========================================
// 1. DUAL COLUMN / BAR CHART (Fee & Expenses)
// ==========================================
export const DualColumnChart = ({
  firstLabel = "Budget Allocated",
  secondLabel = "Expenses",
  data = [],
  title = "Monthly Budget vs Expenses",
}) => {
  const [selectedRange, setSelectedRange] = useState("All Months");
  const [hoveredItem, setHoveredItem] = useState(null);

  // Filter data based on range
  const filteredData =
    selectedRange === "Q1 (Jan-Mar)"
      ? data.slice(0, 3)
      : selectedRange === "Q2 (Apr-Jun)"
        ? data.slice(3, 6)
        : selectedRange === "Q3 (Jul-Sep)"
          ? data.slice(6, 9)
          : selectedRange === "Q4 (Oct-Dec)"
            ? data.slice(9, 12)
            : data;

  const maxValue = Math.max(
    1,
    ...filteredData.map((d) =>
      Math.max(Number(d.collection) || 0, Number(d.expense) || 0)
    )
  );
  const yAxisTicks = [3000, 2500, 2000, 1500, 1000, 500, 0];

  return (
    <div className="dual-column-card">
      <div className="dual-column-header">
        <h3 className="chart-main-title">{title}</h3>
        <div className="chart-filters">
          <div className="select-pill-wrapper">
          </div>
          <div className="select-pill-wrapper">
            <select
              className="chart-select"
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
            >
              <option value="All Months">All Months</option>
              <option value="Q1 (Jan-Mar)">Q1 (Jan-Mar)</option>
              <option value="Q2 (Apr-Jun)">Q2 (Apr-Jun)</option>
              <option value="Q3 (Jul-Sep)">Q3 (Jul-Sep)</option>
              <option value="Q4 (Oct-Dec)">Q4 (Oct-Dec)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="chart-legend-row">
        <div className="legend-item">
          <span className="legend-box fee-color"></span>
          <span>{firstLabel}</span>
        </div>
        <div className="legend-item">
          <span className="legend-box exp-color"></span>
          <span>Expenses</span>
        </div>
      </div>

      {/* Chart Plot Area */}
      <div className="dual-column-plot-area">
        {/* Y Axis Labels */}
        <div className="y-axis-container">
          {yAxisTicks.map((val) => (
            <div key={val} className="y-axis-label">
              ₹ {val}
            </div>
          ))}
        </div>

        {/* Grid and Bars */}
        <div className="plot-grid-wrapper">
          {/* Dashed Gridlines */}
          <div className="gridlines-layer">
            {yAxisTicks.map((val) => (
              <div key={val} className="grid-line" />
            ))}
          </div>

          {/* Columns */}
          <div className="bars-container">
            {filteredData.map((item, idx) => {
              const colHeightPct = Math.min(100, Math.max(4, (item.collection / maxValue) * 100));
              const expHeightPct = Math.min(100, Math.max(4, (item.expense / maxValue) * 100));
              const isHovered = hoveredItem?.month === item.month;

              return (
                <div
                  key={item.month || idx}
                  className={`bar-group ${isHovered ? "active-group" : ""}`}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div className="dual-bars-wrapper">
                    {/* Collection Bar (Green) */}
                    <div className="column-track">
                      <div
                        className="bar-pillar fee-pillar"
                        style={{ height: `${colHeightPct}%` }}
                      >
                        <span className="pillar-tooltip-mini">₹{item.collection}</span>
                      </div>
                    </div>

                    {/* Expense Bar (Red) */}
                    <div className="column-track">
                      <div
                        className="bar-pillar exp-pillar"
                        style={{ height: `${expHeightPct}%` }}
                      >
                        <span className="pillar-tooltip-mini">₹{item.expense}</span>
                      </div>
                    </div>
                  </div>

                  <span className="x-axis-label">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hover Info Tooltip Bar */}
      {hoveredItem && (
        <div className="chart-floating-info animate-fade-in">
          <strong>{hoveredItem.month} Details:</strong>
          <span className="text-emerald"> {firstLabel}: ₹{hoveredItem.collection?.toLocaleString()}</span> |
          <span className="text-coral"> Expenses: ₹{hoveredItem.expense?.toLocaleString()}</span> |
          <span className={hoveredItem.collection >= hoveredItem.expense ? "text-emerald" : "text-coral"}>
            {" "}Net: ₹{(hoveredItem.collection - hoveredItem.expense)?.toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 2. DONUT / PIE CHART WITH HOVER EFFECT
// ==========================================
export const DonutPieChart = ({
  title = "Income June 2024",
  data = [
    { label: "Donation", value: 18500, color: "#acc4e2ff" },
    { label: "Rent", value: 14200, color: "#f59e0b" },
    { label: "Miscellaneous", value: 9800, color: "#06b6d4" },
    { label: "Book Sale", value: 12400, color: "#a855f7" },
    { label: "Uniform Sale", value: 59234, color: "#8b7e74" },
  ],
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const total = data.reduce((sum, item) => sum + (item.value || 0), 0) || 1;

  // Calculate SVG arc paths for donut
  let cumulativeAngle = 0;
  const size = 260;
  const center = size / 2;
  const radius = 95;
  const innerRadius = 55;

  const slices = data.map((item, index) => {
    const sliceAngle = (item.value / total) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + sliceAngle;
    cumulativeAngle += sliceAngle;

    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const x3 = center + innerRadius * Math.cos(endRad);
    const y3 = center + innerRadius * Math.sin(endRad);
    const x4 = center + innerRadius * Math.cos(startRad);
    const y4 = center + innerRadius * Math.sin(startRad);

    const largeArc = sliceAngle > 180 ? 1 : 0;

    const pathData = `
      M ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
      L ${x3} ${y3}
      A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}
      Z
    `;

    const percentage = ((item.value / total) * 100).toFixed(1);

    return {
      ...item,
      pathData,
      percentage,
      index,
    };
  });

  const activeItem = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <div className="donut-chart-card">
      <h3 className="chart-main-title">{title}</h3>

      {/* Legend Top */}
      <div className="donut-legend-wrap">
        {data.map((item, idx) => (
          <div
            key={item.label}
            className={`donut-legend-pill ${hoveredIdx === idx ? "highlighted" : ""}`}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <span className="legend-dot" style={{ background: item.color }}></span>
            <span className="legend-txt">{item.label}</span>
          </div>
        ))}
      </div>

      {/* SVG Donut */}
      <div className="donut-visual-box">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="donut-svg">
          {slices.map((slice) => (
            <path
              key={slice.label}
              d={slice.pathData}
              fill={slice.color}
              className={`donut-segment ${hoveredIdx === slice.index ? "active-segment" : ""}`}
              onMouseEnter={() => setHoveredIdx(slice.index)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
          ))}

          {/* Center Text */}
          <circle cx={center} cy={center} r={innerRadius - 4} className="donut-center-circle" />
          <text
            x={center}
            y={center - 4}
            textAnchor="middle"
            className="donut-center-title"
          >
            {activeItem ? activeItem.label : "Total"}
          </text>
          <text
            x={center}
            y={center + 16}
            textAnchor="middle"
            className="donut-center-val"
          >
            {activeItem ? `₹${activeItem.value.toLocaleString()}` : `₹${total.toLocaleString()}`}
          </text>
        </svg>

        {/* Active Badge Floating */}
        {activeItem && (
          <div
            className="donut-floating-badge animate-scale-up"
            style={{ borderColor: activeItem.color }}
          >
            <strong>{activeItem.label}:</strong> ₹{activeItem.value.toLocaleString()} ({activeItem.percentage}%)
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 3. ROW BAR CHART (Horizontal Analytics)
// ==========================================
export const RowBarChart = ({ title, items = [] }) => {
  const maxVal = Math.max(1, ...items.map((i) => i.value));

  return (
    <div className="row-bar-card">
      {title && <h3 className="chart-main-title">{title}</h3>}
      <div className="row-bar-list">
        {items.map((item, idx) => {
          const pct = Math.round((item.value / maxVal) * 100);
          return (
            <div className="row-bar-item" key={item.label || idx}>
              <div className="row-bar-meta">
                <span className="row-bar-label">{item.label}</span>
                <span className="row-bar-val">₹{item.value.toLocaleString()} ({pct}%)</span>
              </div>
              <div className="row-bar-track">
                <div
                  className="row-bar-fill"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: item.color || "#2563eb",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
