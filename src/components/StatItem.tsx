export type Stat = { value: string; label: string; description: string };

export default function StatItem({ value, label, description }: Stat) {
  return (
    <div className="stat-item">
      <div className="stat-number">{value}</div>
      <div className="stat-label">{label}</div>
      <p className="stat-description">{description}</p>
    </div>
  );
}
