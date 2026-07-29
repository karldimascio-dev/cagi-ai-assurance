type DashboardCardProps = {
  title: string;
  value: string;
  detail: string;
  trend?: string;
  accent?: "teal" | "amber" | "red" | "blue";
};

export function DashboardCard({
  title,
  value,
  detail,
  trend,
  accent = "teal",
}: DashboardCardProps) {
  return (
    <article className={`dashboard-card dashboard-card-${accent}`}>
      <div className="dashboard-card-heading">
        <span>{title}</span>
        <span className="dashboard-card-marker" />
      </div>

      <div className="dashboard-card-value">{value}</div>

      <div className="dashboard-card-footer">
        <span>{detail}</span>
        {trend && <strong>{trend}</strong>}
      </div>
    </article>
  );
}