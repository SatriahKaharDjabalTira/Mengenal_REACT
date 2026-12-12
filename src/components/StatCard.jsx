export default function StatCard({ tone = "purple", label, value, caption }) {
  return (
    <div className={`stat-card ${tone}`}>
      <span>{label}</span>
      <h2>{value}</h2>
      <p>{caption}</p>
    </div>
  );
}
