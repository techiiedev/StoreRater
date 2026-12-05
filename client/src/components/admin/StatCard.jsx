export default function StatCard({
  label,
  value,
  description,
  icon: Icon,
  accent = "forest",
}) {
  return (
    <article className={`stat-card stat-${accent}`}>
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon"><Icon size={19} strokeWidth={1.8} /></div>
      </div>

      <strong className="stat-value">
        {Number(value || 0).toLocaleString("en-IN")}
      </strong>

      <span className="stat-description">{description}</span>
    </article>
  );
}