import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Database,
  MessageSquare,
  Server,
  Smartphone,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../auth/AuthContext";
import Badge from "../components/Badge";
import ChartCard from "../components/ChartCard";
import ChartTooltip from "../components/ChartTooltip";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import {
  conversations,
  dashboardKpis,
  weeklyVolume,
} from "../data/mockData";
import { axisTick, chart } from "../lib/chartTheme";

const totalVolume = weeklyVolume.map((day) => ({
  ...day,
  total: day.inbound + day.outbound,
}));

const weeklyTotal = totalVolume.reduce((sum, day) => sum + day.total, 0);

const statusTone = {
  open: "info",
  resolved: "success",
  escalated: "warning",
};

const systemStatus = [
  {
    name: "AI engine",
    detail: "Gemini · local bridge",
    icon: Smartphone,
  },
  {
    name: "SMS gateway",
    detail: "Africa's Talking · sandbox",
    icon: Server,
  },
  {
    name: "PostgreSQL",
    detail: "Primary database",
    icon: Database,
  },
];

const todayDelivery = [
  {
    key: "delivered",
    label: "Delivered",
    value: 168,
    icon: CheckCircle2,
    tone: "good",
  },
  {
    key: "pending",
    label: "Pending",
    value: 2,
    icon: Clock3,
    tone: "warning",
  },
  {
    key: "failed",
    label: "Failed",
    value: 1,
    icon: AlertTriangle,
    tone: "critical",
  },
];

const todayTotal = todayDelivery.reduce((sum, item) => sum + item.value, 0);
const deliveryRate = ((todayDelivery[0].value / todayTotal) * 100).toFixed(1);

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user.name.split(" ")[0];
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <PageHeader
        eyebrow={today}
        title={`${greeting}, ${firstName}`}
        description="Here is how the SMS assistant is performing today."
        actions={
          <Link to="/messages" className="primary-btn">
            <MessageSquare size={17} aria-hidden="true" />
            Open inbox
          </Link>
        }
      />

      <div className="stat-grid">
        {dashboardKpis.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="dashboard-grid">
        <ChartCard
          className="span-2"
          title="Message volume"
          description={`${weeklyTotal.toLocaleString()} messages over the last 7 days`}
          table={{
            columns: ["Day", "Inbound", "Outbound", "Total"],
            rows: totalVolume.map((day) => [
              day.day,
              day.inbound,
              day.outbound,
              day.total,
            ]),
          }}
        >
          <ResponsiveContainer width="100%" height={286}>
            <AreaChart
              data={totalVolume}
              margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="volumeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chart.series.blue} stopOpacity={0.22} />
                  <stop offset="100%" stopColor={chart.series.blue} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke={chart.grid}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                tick={axisTick}
                tickLine={false}
                axisLine={{ stroke: chart.axis }}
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
              <Area
                type="monotone"
                dataKey="total"
                name="Messages"
                stroke={chart.series.blue}
                strokeWidth={2}
                fill="url(#volumeFill)"
                activeDot={{ r: 4, strokeWidth: 2, stroke: chart.surface }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <section className="card status-card">
          <header className="card-head">
            <div>
              <h2>System status</h2>
              <p>Services used by the SMS pipeline</p>
            </div>
            <Badge tone="success">Operational</Badge>
          </header>

          <ul className="status-list">
            {systemStatus.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.name}>
                  <span className="status-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>{service.name}</strong>
                    <small>{service.detail}</small>
                  </div>
                  <span className="status-dot" aria-label="Online" />
                </li>
              );
            })}
          </ul>

          <div className="status-foot">
            <span>Last checked just now</span>
            <Link to="/settings" className="text-link text-link-inline">
              Configure
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="card recent-card span-2">
          <header className="card-head">
            <div>
              <h2>Recent conversations</h2>
              <p>Latest customer questions and AI replies</p>
            </div>
            <Link to="/messages" className="text-link text-link-inline">
              View all
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </header>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Last message</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="align-right">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {conversations.slice(0, 5).map((thread) => (
                  <tr key={thread.id}>
                    <td>
                      <Link
                        to={`/messages?thread=${thread.id}`}
                        className="customer-cell"
                      >
                        <span className="avatar avatar-sm">
                          {thread.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                        <span>
                          <strong>{thread.name}</strong>
                          <small>{thread.phone}</small>
                        </span>
                      </Link>
                    </td>
                    <td className="message-preview">{thread.preview}</td>
                    <td>
                      <Badge tone={statusTone[thread.status]}>
                        {thread.status}
                      </Badge>
                    </td>
                    <td className="align-right muted">{thread.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card delivery-card">
          <header className="card-head">
            <div>
              <h2>Delivery health</h2>
              <p>Outbound SMS today</p>
            </div>
          </header>

          <div className="delivery-hero">
            <strong>{deliveryRate}%</strong>
            <span>of {todayTotal} messages delivered</span>
          </div>

          <div className="meter" aria-hidden="true">
            <span
              className="meter-fill"
              style={{ width: `${deliveryRate}%` }}
            />
          </div>

          <ul className="delivery-list">
            {todayDelivery.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.key}>
                  <span className={`delivery-icon is-${item.tone}`}>
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </li>
              );
            })}
          </ul>

          <Link to="/analytics" className="text-link text-link-inline">
            View delivery analytics
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
