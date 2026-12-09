import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  LogOut,
  Menu,
  Search,
  Settings,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { notifications } from "../data/mockData";

const notificationIcons = {
  warning: AlertTriangle,
  info: UserPlus,
  success: CheckCircle2,
};

const notificationTones = {
  warning: "warning",
  info: "info",
  success: "success",
};

export default function Topbar({ title, onMenu }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [search, setSearch] = useState("");
  const [menu, setMenu] = useState(null);
  const barRef = useRef(null);

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") setMenu(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menu) return undefined;

    function onPointerDown(event) {
      if (barRef.current && !barRef.current.contains(event.target)) {
        setMenu(null);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [menu]);

  function handleSearch(event) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/messages?q=${encodeURIComponent(query)}` : "/messages");
  }

  return (
    <header className="topbar" ref={barRef}>
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={onMenu}
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>
        <div className="topbar-title">
          <span>Workspace</span>
          <strong>{title}</strong>
        </div>
      </div>

      <div className="topbar-right">
        <form className="topbar-search" onSubmit={handleSearch} role="search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search conversations…"
            aria-label="Search conversations"
          />
        </form>

        <span className="env-pill">
          <span className="status-dot" aria-hidden="true" />
          Sandbox
        </span>

        <div className="dropdown-wrap">
          <button
            type="button"
            className={`icon-btn${menu === "notifications" ? " is-active" : ""}`}
            aria-label="Notifications"
            aria-expanded={menu === "notifications"}
            onClick={() =>
              setMenu((current) =>
                current === "notifications" ? null : "notifications"
              )
            }
          >
            <Bell size={19} />
            <span className="notification-dot" aria-hidden="true" />
          </button>

          {menu === "notifications" && (
            <div className="dropdown notification-dropdown">
              <div className="dropdown-head">
                <strong>Notifications</strong>
                <span>{notifications.length} new</span>
              </div>
              <ul className="notification-list">
                {notifications.map((item) => {
                  const Icon = notificationIcons[item.type] || Bell;
                  return (
                    <li key={item.id} className="notification-item">
                      <span
                        className={`notification-icon is-${notificationTones[item.type]}`}
                      >
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.body}</p>
                        <small>{item.time}</small>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div className="dropdown-wrap">
          <button
            type="button"
            className="avatar-button"
            aria-label="Account menu"
            aria-expanded={menu === "account"}
            onClick={() =>
              setMenu((current) => (current === "account" ? null : "account"))
            }
          >
            <span className="avatar">{initials}</span>
          </button>

          {menu === "account" && (
            <div className="dropdown account-dropdown">
              <div className="account-summary">
                <span className="avatar avatar-lg">{initials}</span>
                <div>
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </div>
              </div>
              <Link
                to="/settings"
                className="dropdown-link"
                onClick={() => setMenu(null)}
              >
                <Settings size={16} />
                Account settings
              </Link>
              <button
                type="button"
                className="dropdown-link is-danger"
                onClick={logout}
              >
                <LogOut size={16} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
