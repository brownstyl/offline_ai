import { useEffect, useState } from "react";
import {
  Bell,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  MessageSquare,
  Smartphone,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import Badge from "../components/Badge";
import PageHeader from "../components/PageHeader";
import Switch from "../components/Switch";

const tabs = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "ai", label: "AI engine", icon: Sparkles },
  { id: "sms", label: "SMS gateway", icon: Smartphone },
  { id: "notifications", label: "Notifications", icon: Bell },
];

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const [tab, setTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });

  const [ai, setAi] = useState({
    model: "gemini-1.5-flash",
    tone: "Friendly",
    maxLength: "320",
    prompt:
      "You are NexusSMS, a concise SMS assistant for customers in Kenya. Answer in plain language, keep replies under 320 characters, and recommend a professional for medical or veterinary emergencies.",
    fallback: true,
  });

  const [sms, setSms] = useState({
    provider: "Africa's Talking",
    username: "sandbox",
    apiKey: "atsk_demo_2f9c84b1e0",
    senderId: "22384",
    webhook: "https://api.nexussms.com/incoming-sms",
  });

  const [preferences, setPreferences] = useState({
    digest: true,
    failures: true,
    newCustomers: false,
    weekly: true,
  });

  useEffect(() => {
    if (!saved) return undefined;
    const timer = window.setTimeout(() => setSaved(false), 2600);
    return () => window.clearTimeout(timer);
  }, [saved]);

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  function selectTab(id) {
    setTab(id);
    setSaved(false);
    setCopied(false);
  }

  function handleProfileSave(event) {
    event.preventDefault();
    updateProfile({
      name: profile.name.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
    });
    setSaved(true);
  }

  function handleAiSave(event) {
    event.preventDefault();
    setSaved(true);
  }

  function handleSmsSave(event) {
    event.preventDefault();
    setSaved(true);
  }

  function handlePreferencesSave(event) {
    event.preventDefault();
    setSaved(true);
  }

  async function copyWebhook() {
    try {
      await navigator.clipboard.writeText(sms.webhook);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your account, the AI engine and the SMS gateway."
      />

      <div className="settings-layout">
        <nav className="card settings-tabs" aria-label="Settings sections">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`settings-tab${tab === item.id ? " is-active" : ""}`}
                aria-current={tab === item.id ? "page" : undefined}
                onClick={() => selectTab(item.id)}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <section className="card settings-panel">
          {tab === "profile" ? (
            <form onSubmit={handleProfileSave}>
              <div className="settings-head">
                <div>
                  <h2>Profile</h2>
                  <p>How your admin account appears across the dashboard.</p>
                </div>
              </div>

              <div className="profile-summary">
                <span className="avatar avatar-xl">{initials}</span>
                <div>
                  <strong>{profile.name}</strong>
                  <small>
                    {user.role} · {profile.email}
                  </small>
                </div>
                <Badge tone="success">Verified</Badge>
              </div>

              <div className="form-grid two-col">
                <label className="field">
                  <span>Full name</span>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    required
                  />
                </label>

                <label className="field">
                  <span>Email address</span>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    required
                  />
                </label>

                <label className="field">
                  <span>Phone number</span>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        phone: event.target.value,
                      }))
                    }
                  />
                </label>

                <label className="field">
                  <span>Role</span>
                  <input type="text" value={user.role} disabled />
                  <small className="field-hint">
                    Roles are managed by the backend.
                  </small>
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  Save profile
                </button>
                {saved ? (
                  <span className="save-state">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Saved
                  </span>
                ) : null}
              </div>
            </form>
          ) : null}

          {tab === "ai" ? (
            <form onSubmit={handleAiSave}>
              <div className="settings-head">
                <div>
                  <h2>AI engine</h2>
                  <p>Controls the model and tone used for SMS replies.</p>
                </div>
                <Badge tone="success">Online</Badge>
              </div>

              <div className="form-grid two-col">
                <label className="field">
                  <span>Model</span>
                  <select
                    className="select-control"
                    value={ai.model}
                    onChange={(event) =>
                      setAi((current) => ({ ...current, model: event.target.value }))
                    }
                  >
                    <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                    <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                    <option value="local-fallback">Local fallback model</option>
                  </select>
                </label>

                <label className="field">
                  <span>Reply tone</span>
                  <select
                    className="select-control"
                    value={ai.tone}
                    onChange={(event) =>
                      setAi((current) => ({ ...current, tone: event.target.value }))
                    }
                  >
                    <option value="Friendly">Friendly</option>
                    <option value="Concise">Concise</option>
                    <option value="Formal">Formal</option>
                  </select>
                </label>

                <label className="field">
                  <span>Maximum reply length</span>
                  <input
                    type="number"
                    min="120"
                    max="640"
                    step="10"
                    value={ai.maxLength}
                    onChange={(event) =>
                      setAi((current) => ({
                        ...current,
                        maxLength: event.target.value,
                      }))
                    }
                  />
                  <small className="field-hint">
                    Characters per SMS reply. Longer replies may be split by the gateway.
                  </small>
                </label>
              </div>

              <label className="field">
                <span>System prompt</span>
                <textarea
                  rows={6}
                  value={ai.prompt}
                  onChange={(event) =>
                    setAi((current) => ({ ...current, prompt: event.target.value }))
                  }
                />
                <small className="field-hint">
                  This instructs the AI service on tone, length and safety.
                </small>
              </label>

              <div className="switch-field">
                <div>
                  <strong>Offline fallback</strong>
                  <small>
                    Use the local model when Gemini cannot be reached.
                  </small>
                </div>
                <Switch
                  checked={ai.fallback}
                  onChange={() =>
                    setAi((current) => ({ ...current, fallback: !current.fallback }))
                  }
                  label="Toggle offline fallback"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  Save AI settings
                </button>
                {saved ? (
                  <span className="save-state">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Saved
                  </span>
                ) : null}
              </div>
            </form>
          ) : null}

          {tab === "sms" ? (
            <form onSubmit={handleSmsSave}>
              <div className="settings-head">
                <div>
                  <h2>SMS gateway</h2>
                  <p>Credentials and callback settings for outbound SMS.</p>
                </div>
                <Badge tone="warning">Sandbox</Badge>
              </div>

              <div className="form-grid two-col">
                <label className="field">
                  <span>Provider</span>
                  <select
                    className="select-control"
                    value={sms.provider}
                    onChange={(event) =>
                      setSms((current) => ({
                        ...current,
                        provider: event.target.value,
                      }))
                    }
                  >
                    <option value="Africa's Talking">Africa&apos;s Talking</option>
                    <option value="Twilio">Twilio</option>
                    <option value="Android gateway">Android gateway</option>
                  </select>
                </label>

                <label className="field">
                  <span>Username</span>
                  <input
                    type="text"
                    value={sms.username}
                    onChange={(event) =>
                      setSms((current) => ({
                        ...current,
                        username: event.target.value,
                      }))
                    }
                  />
                </label>

                <label className="field">
                  <span>API key</span>
                  <div className="field-control">
                    <KeyRound size={16} aria-hidden="true" />
                    <input
                      type={showKey ? "text" : "password"}
                      value={sms.apiKey}
                      onChange={(event) =>
                        setSms((current) => ({
                          ...current,
                          apiKey: event.target.value,
                        }))
                      }
                    />
                    <button
                      type="button"
                      className="field-action"
                      onClick={() => setShowKey((current) => !current)}
                      aria-label={showKey ? "Hide API key" : "Show API key"}
                    >
                      {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </label>

                <label className="field">
                  <span>Sender ID / shortcode</span>
                  <input
                    type="text"
                    value={sms.senderId}
                    onChange={(event) =>
                      setSms((current) => ({
                        ...current,
                        senderId: event.target.value,
                      }))
                    }
                  />
                </label>
              </div>

              <label className="field">
                <span>Incoming SMS webhook</span>
                <div className="field-control">
                  <MessageSquare size={16} aria-hidden="true" />
                  <input
                    type="text"
                    value={sms.webhook}
                    readOnly
                    className="readonly-input"
                  />
                  <button
                    type="button"
                    className="field-action field-action-text"
                    onClick={copyWebhook}
                  >
                    <Copy size={14} aria-hidden="true" />
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <small className="field-hint">
                  Register this URL with the SMS provider. During development it
                  should point at your ngrok tunnel.
                </small>
              </label>

              <div className="notice is-warning">
                <KeyRound size={18} aria-hidden="true" />
                <span>
                  Sandbox and live credentials are different. A sandbox key will
                  fail against the live API and vice versa.
                </span>
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  Save gateway settings
                </button>
                {saved ? (
                  <span className="save-state">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Saved
                  </span>
                ) : null}
              </div>
            </form>
          ) : null}

          {tab === "notifications" ? (
            <form onSubmit={handlePreferencesSave}>
              <div className="settings-head">
                <div>
                  <h2>Notifications</h2>
                  <p>Choose which operational emails and alerts you receive.</p>
                </div>
              </div>

              <ul className="toggle-list">
                {[
                  {
                    key: "digest",
                    title: "Daily digest",
                    description:
                      "A morning summary of yesterday's conversations and delivery rate.",
                  },
                  {
                    key: "failures",
                    title: "Delivery failures",
                    description:
                      "Alert me when outbound SMS messages fail to reach a customer.",
                  },
                  {
                    key: "newCustomers",
                    title: "New customers",
                    description:
                      "Notify me when a new phone number starts a conversation.",
                  },
                  {
                    key: "weekly",
                    title: "Weekly report",
                    description:
                      "A Monday report covering volume, top questions and AI quality.",
                  },
                ].map((item) => (
                  <li key={item.key}>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </div>
                    <Switch
                      checked={preferences[item.key]}
                      onChange={() =>
                        setPreferences((current) => ({
                          ...current,
                          [item.key]: !current[item.key],
                        }))
                      }
                      label={`Toggle ${item.title}`}
                    />
                  </li>
                ))}
              </ul>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  Save preferences
                </button>
                {saved ? (
                  <span className="save-state">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Saved
                  </span>
                ) : null}
              </div>
            </form>
          ) : null}
        </section>
      </div>
    </>
  );
}
