import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartCard from "../components/ChartCard";
import ChartTooltip from "../components/ChartTooltip";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import { api } from "../lib/api";
import { axisTick, chart } from "../lib/chartTheme";

const ranges = [7, 30, 90];

const rangeMeta = {
  7: { customers: 1284, resolution: 94.2 },
  30: { customers: 3120, resolution: 93.6 },
  90: { customers: 5480, resolution: 92.8 },
};

function EndLabel({ x, y, index, lastIndex, name, color }) {
  if (index !== lastIndex) return null;
  return (
    <text x={x + 8} y={y + 4} fill={color} fontSize={12} fontWeight={600}>
      {name}
    </text>
  );
}

export default function Analytics() {
  const [range, setRange] = useState(7);
  const [data, setData] = useState(null);

  useEffect(() => {
    let active = true;

    api.getAnalytics(range).then((result) => {
      if (!active) return;
      setData(result);
    });

    return () => {
      active = false;
    };
  }, [range]);

  const derived = useMemo(() => {
    if (!data) return null;

    const { volume, responseTimes, topQuestions, delivery } = data;
    const totalMessages = volume.reduce(
      (sum, day) => sum + day.inbound + day.outbound,
      0
    );
    const avgResponse =
      responseTimes.reduce((sum, day) => sum + day.seconds, 0) /
      Math.max(responseTimes.length, 1);
    const deliveryTotal =
      delivery.delivered + delivery.pending + delivery.failed;
    const deliveryRate = (delivery.delivered / deliveryTotal) * 100;
    const meta = rangeMeta[range];

    const deliverySegments = [
      {
        key: "delivered",
        label: "Delivered",
        value: delivery.delivered,
        color: chart.status.good,
        icon: CheckCircle2,
      },
      {
        key: "pending",
        label: "Pending",
        value: delivery.pending,
        color: chart.status.warning,
        icon: Clock3,
      },
      {
        key: "failed",
        label: "Failed",
        value: delivery.failed,
        color: chart.status.critical,
        icon: AlertTriangle,
      },
    ].map((segment) => ({
      ...segment,
      share: (segment.value / deliveryTotal) * 100,
    }));

    return {
      totalMessages,
      avgResponse,
      deliveryTotal,
      deliveryRate,
      meta,
      deliverySegments,
      rankedQuestions: [...topQuestions].sort((a, b) => b.count - a.count),
    };
  }, [data, range]);

  const kpis = derived
    ? [
        {
          label: "Messages sent",
          value: derived.totalMessages.toLocaleString(),
          icon: "message",
        },
        {
          label: "Unique customers",
          value: derived.meta.customers.toLocaleString(),
          icon: "users",
        },
        {
          label: "Avg. response time",
          value: `${derived.avgResponse.toFixed(1)}s`,
          icon: "clock",
        },
        {
          label: "Delivery rate",
          value: `${derived.deliveryRate.toFixed(1)}%`,
          icon: "sparkles",
        },
      ]
    : [];

  return (
    <>
      <PageHeader
        title="Analytics"
        description="Volume, resolution quality and delivery health for the SMS assistant."
        actions={
          <div className="segmented-control" role="group" aria-label="Date range">
            {ranges.map((days) => (
              <button
                key={days}
                type="button"
                className={range === days ? "is-active" : ""}
                aria-pressed={range === days}
                onClick={() => setRange(days)}
              >
                {days} days
              </button>
            ))}
          </div>
        }
      />

      {!data || !derived ? (
        <div className="card loading-state">
          <span className="spinner" aria-hidden="true" />
          Loading analytics…
        </div>
      ) : (
        <>
          <div className="stat-grid">
            {kpis.map((kpi) => (
              <StatCard key={kpi.label} {...kpi} />
            ))}
          </div>

          <div className="analytics-grid">
            <ChartCard
              className="span-2"
              title="Messages over time"
              description="Inbound questions compared with outbound AI replies"
              table={{
                columns: ["Date", "Inbound", "Outbound", "Total"],
                rows: data.volume.map((day) => [
                  day.label,
                  day.inbound,
                  day.outbound,
                  day.inbound + day.outbound,
                ]),
              }}
            >
              <ResponsiveContainer width="100%" height={320}>
                <LineChart
                  data={data.volume}
                  margin={{ top: 8, right: 82, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke={chart.grid}
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={axisTick}
                    tickLine={false}
                    axisLine={{ stroke: chart.axis }}
                    minTickGap={32}
                    dy={6}
                  />
                  <YAxis
                    tick={axisTick}
                    tickLine={false}
                    axisLine={false}
                    width={48}
                  />
                  <Tooltip
                    content={<ChartTooltip />}
                    cursor={{ stroke: chart.axis, strokeDasharray: "4 4" }}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontSize: 12, paddingBottom: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="inbound"
                    name="Inbound"
                    stroke={chart.series.blue}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, stroke: chart.surface, strokeWidth: 2 }}
                    animationDuration={450}
                    label={
                      <EndLabel
                        lastIndex={data.volume.length - 1}
                        name="Inbound"
                        color={chart.series.blue}
                      />
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey="outbound"
                    name="Outbound"
                    stroke={chart.series.orange}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, stroke: chart.surface, strokeWidth: 2 }}
                    animationDuration={450}
                    label={
                      <EndLabel
                        lastIndex={data.volume.length - 1}
                        name="Outbound"
                        color={chart.series.orange}
                      />
                    }
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <section className="card delivery-status-card">
              <header className="card-head">
                <div>
                  <h2>Delivery status</h2>
                  <p>Outbound SMS in the selected range</p>
                </div>
              </header>

              <div className="delivery-hero">
                <strong>{derived.deliveryRate.toFixed(1)}%</strong>
                <span>
                  delivered · {derived.deliveryTotal.toLocaleString()} messages
                </span>
              </div>

              <div
                className="segmented-bar"
                role="img"
                aria-label={derived.deliverySegments
                  .map(
                    (segment) =>
                      `${segment.label} ${segment.value.toLocaleString()} (${segment.share.toFixed(1)}%)`
                  )
                  .join(", ")}
              >
                {derived.deliverySegments.map((segment) => (
                  <span
                    key={segment.key}
                    className={`segment${segment.share < 12 ? " is-narrow" : ""}${
                      segment.key === "pending" ? " is-dark-text" : ""
                    }`}
                    style={{
                      width: `${segment.share}%`,
                      backgroundColor: segment.color,
                    }}
                  >
                    {segment.share >= 12 ? `${segment.share.toFixed(0)}%` : ""}
                  </span>
                ))}
              </div>

              <ul className="segmented-legend">
                {derived.deliverySegments.map((segment) => {
                  const Icon = segment.icon;
                  return (
                    <li key={segment.key}>
                      <span
                        className="legend-swatch"
                        style={{ backgroundColor: segment.color }}
                        aria-hidden="true"
                      />
                      <span className="legend-label">
                        <Icon size={14} aria-hidden="true" />
                        {segment.label}
                      </span>
                      <strong>{segment.value.toLocaleString()}</strong>
                      <small>{segment.share.toFixed(1)}%</small>
                    </li>
                  );
                })}
              </ul>
            </section>

            <ChartCard
              title="Top questions"
              description="Most frequent customer topics"
              table={{
                columns: ["Question", "Messages"],
                rows: derived.rankedQuestions.map((item) => [
                  item.question,
                  item.count,
                ]),
              }}
            >
              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={derived.rankedQuestions}
                  layout="vertical"
                  margin={{ top: 4, right: 48, left: 8, bottom: 4 }}
                >
                  <CartesianGrid
                    horizontal={false}
                    stroke={chart.grid}
                    strokeDasharray="3 3"
                  />
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="short"
                    width={132}
                    tick={{ ...axisTick, fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    content={<ChartTooltip />}
                    cursor={{ fill: "rgba(37, 125, 224, 0.06)" }}
                  />
                  <Bar
                    dataKey="count"
                    name="Questions"
                    fill={chart.series.blue}
                    barSize={16}
                    radius={[0, 4, 4, 0]}
                    animationDuration={450}
                  >
                    <LabelList
                      dataKey="count"
                      position="right"
                      fill={chart.textSecondary}
                      fontSize={12}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Peak hours"
              description="When customers send the most messages"
              table={{
                columns: ["Hour", "Messages"],
                rows: data.peakHours.map((item) => [item.hour, item.messages]),
              }}
            >
              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={data.peakHours}
                  margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke={chart.grid}
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="hour"
                    tick={axisTick}
                    tickLine={false}
                    axisLine={{ stroke: chart.axis }}
                    minTickGap={12}
                    dy={6}
                  />
                  <YAxis
                    tick={axisTick}
                    tickLine={false}
                    axisLine={false}
                    width={48}
                  />
                  <Tooltip
                    content={<ChartTooltip />}
                    cursor={{ fill: "rgba(37, 125, 224, 0.06)" }}
                  />
                  <Bar
                    dataKey="messages"
                    name="Messages"
                    fill={chart.series.blue}
                    barSize={16}
                    radius={[4, 4, 0, 0]}
                    animationDuration={450}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              className="span-2"
              title="Response time"
              description="Average seconds between an inbound SMS and the AI reply"
              table={{
                columns: ["Date", "Avg. seconds"],
                rows: data.responseTimes.map((point) => [
                  point.label,
                  point.seconds,
                ]),
              }}
            >
              <ResponsiveContainer width="100%" height={260}>
                <LineChart
                  data={data.responseTimes}
                  margin={{ top: 8, right: 24, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke={chart.grid}
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={axisTick}
                    tickLine={false}
                    axisLine={{ stroke: chart.axis }}
                    minTickGap={32}
                    dy={6}
                  />
                  <YAxis
                    tick={axisTick}
                    tickLine={false}
                    axisLine={false}
                    width={48}
                    unit="s"
                  />
                  <Tooltip
                    content={<ChartTooltip unit="s" />}
                    cursor={{ stroke: chart.axis, strokeDasharray: "4 4" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="seconds"
                    name="Avg. response"
                    stroke={chart.series.aqua}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, stroke: chart.surface, strokeWidth: 2 }}
                    animationDuration={450}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </>
      )}
    </>
  );
}
