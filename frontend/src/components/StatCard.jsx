import {
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  MessageSquare,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
} from "recharts";

const icons = {
  message: MessageSquare,
  users: Users,
  clock: Clock3,
  sparkles: Sparkles,
};

export default function StatCard({
  label,
  value,
  delta,
  trend = "up",
  tone = "good",
  icon = "message",
  spark = [],
}) {
  const Icon = icons[icon] || MessageSquare;
  const TrendIcon = trend === "down" ? ArrowDownRight : ArrowUpRight;
  const sparkData = spark.map((point, index) => ({ index, value: point }));
  const sparkColor = tone === "bad" ? "#dc3c3d" : "#257de0";

  return (
    <article className="card stat-card">
      <div className="stat-card-top">
        <span className="stat-icon">
          <Icon size={19} strokeWidth={2} aria-hidden="true" />
        </span>
        {delta ? (
          <span
            className={`stat-delta${tone === "bad" ? " is-bad" : " is-good"}`}
          >
            <TrendIcon size={14} aria-hidden="true" />
            {delta}
          </span>
        ) : null}
      </div>

      <p className="stat-label">{label}</p>
      <div className="stat-bottom">
        <strong className="stat-value">{value}</strong>
        {spark.length > 0 ? (
          <div className="stat-spark" aria-hidden="true">
            <ResponsiveContainer width="100%" height={36}>
              <LineChart data={sparkData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={sparkColor}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : null}
      </div>
    </article>
  );
}
