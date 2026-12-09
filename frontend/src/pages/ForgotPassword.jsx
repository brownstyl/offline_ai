import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Mail, XCircle } from "lucide-react";
import { demoCredentials } from "../auth/AuthContext";
import Logo from "../components/Logo";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    window.setTimeout(() => {
      setSubmitting(false);
      if (email.trim().toLowerCase() === demoCredentials.email) {
        setStatus({
          type: "success",
          message:
            "Password reset instructions have been sent to your email address.",
        });
      } else {
        setStatus({ type: "error", message: "No account was found for that email address." });
      }
    }, 450);
  }

  return (
    <div className="auth-shell is-single">
      <div className="auth-single-card card">
        <Logo />

        <div className="auth-single-head">
          <h1>Reset your password</h1>
          <p>
            Enter the email linked to your admin account and we will send reset
            instructions.
          </p>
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

          {status ? (
            <div className={`notice is-${status.type}`} role="status">
              {status.type === "success" ? (
                <CheckCircle2 size={18} aria-hidden="true" />
              ) : (
                <XCircle size={18} aria-hidden="true" />
              )}
              <span>{status.message}</span>
            </div>
          ) : null}

          <button type="submit" className="primary-btn" disabled={submitting}>
            {submitting ? "Sending…" : "Send reset instructions"}
          </button>
        </form>

        <div className="auth-single-footer">
          <Link to="/login" className="text-link text-link-inline">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to sign in
          </Link>
          <p>Demo account: {demoCredentials.email}</p>
        </div>
      </div>
    </div>
  );
}
