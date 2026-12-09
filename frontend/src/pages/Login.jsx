import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  ShieldCheck,
  Signal,
  WifiOff,
  Zap,
} from "lucide-react";
import { demoCredentials, useAuth } from "../auth/AuthContext";
import Logo from "../components/Logo";

const features = [
  {
    icon: Signal,
    title: "Works on any phone",
    text: "Plain SMS — no smartphone or app required.",
  },
  {
    icon: WifiOff,
    title: "No mobile data",
    text: "Customers reach the assistant over the GSM network.",
  },
  {
    icon: Zap,
    title: "Answers in seconds",
    text: "The AI engine replies before the customer loses interest.",
  },
];

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const result = await login(email, password, remember);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    const destination = location.state?.from?.pathname || "/dashboard";
    navigate(destination, { replace: true });
  }

  function fillDemoCredentials() {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
    setError("");
  }

  return (
    <div className="auth-shell">
      <section className="auth-brand">
        <div className="auth-brand-top">
          <Logo />
          <span className="auth-pill">
            <span className="status-dot" aria-hidden="true" />
            AI service online
          </span>
        </div>

        <div className="auth-brand-copy">
          <p className="eyebrow">AI-assisted SMS for everyone</p>
          <h1>Answers over SMS, powered by offline AI.</h1>
          <p>
            Monitor conversations, support customers, and keep your knowledge
            base sharp — all from one admin workspace.
          </p>

          <ul className="auth-feature-list">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title}>
                  <span className="auth-feature-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <strong>{feature.title}</strong>
                    <small>{feature.text}</small>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="auth-brand-stats">
          <div>
            <strong>1,284</strong>
            <span>Active customers</span>
          </div>
          <div>
            <strong>94.2%</strong>
            <span>AI resolution</span>
          </div>
          <div>
            <strong>6.2s</strong>
            <span>Avg. reply</span>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-mobile-logo">
            <Logo />
          </div>

          <div className="auth-card-head">
            <span className="auth-lock">
              <ShieldCheck size={20} aria-hidden="true" />
            </span>
            <div>
              <h2>Admin sign in</h2>
              <p>Use your NexusSMS administrator account.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <label className="field">
              <span>Email address</span>
              <div className="field-control">
                <Mail size={17} aria-hidden="true" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@nexussms.com"
                  autoComplete="email"
                  required
                />
              </div>
            </label>

            <label className="field">
              <span>Password</span>
              <div className="field-control">
                <ShieldCheck size={17} aria-hidden="true" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="field-action"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            <div className="auth-form-row">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                <span>Keep me signed in</span>
              </label>
              <Link to="/forgot-password" className="text-link">
                Forgot password?
              </Link>
            </div>

            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit" className="primary-btn auth-submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
              {!submitting ? <ArrowRight size={17} aria-hidden="true" /> : null}
            </button>
          </form>

          <div className="demo-callout">
            <div>
              <strong>Demo access</strong>
              <p>
                {demoCredentials.email} · {demoCredentials.password}
              </p>
            </div>
            <button
              type="button"
              className="ghost-btn ghost-btn-sm"
              onClick={fillDemoCredentials}
            >
              Fill in
            </button>
          </div>

          <p className="auth-footnote">
            This dashboard is a frontend prototype. Authentication is mocked
            until the Go backend exposes real admin endpoints.
          </p>
        </div>
      </section>
    </div>
  );
}
