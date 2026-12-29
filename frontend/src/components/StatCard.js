import Sticker from "./Sticker";

const StatCard = ({ icon, label, value, color }) => (
  <div className="stat-card" style={{ borderTopColor: color || "#ff4b2b" }}>
    <div className="stat-icon" style={{ background: (color || "#ff4b2b") + "22" }}>
      {typeof icon === "string" && !icon.match(/\p{Emoji}/u) ? (
        <Sticker name={icon} size={32} />
      ) : typeof icon === "string" ? (
        <Sticker name="fire" size={32} />
      ) : (
        icon
      )}
    </div>
    <div>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  </div>
);

export default StatCard;
