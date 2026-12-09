export default function ChartTooltip({ active, payload, label, unit = "" }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((entry) => (
        <div className="chart-tooltip-row" key={entry.dataKey ?? entry.name}>
          <span
            className="chart-tooltip-dot"
            style={{ backgroundColor: entry.color || entry.stroke }}
            aria-hidden="true"
          />
          <span>{entry.name}</span>
          <strong>
            {typeof entry.value === "number"
              ? entry.value.toLocaleString()
              : entry.value}
            {unit}
          </strong>
        </div>
      ))}
    </div>
  );
}
