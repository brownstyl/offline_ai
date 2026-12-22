import {
  BarChart3,
  BookOpen,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { conversations } from "../data/mockData";
import Logo from "./Logo";

const unreadCount = conversations.reduce((total, thread) => total + thread.unread, 0);

const workspaceLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/messages", label: "Messages", icon: MessageSquare, badge: unreadCount },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

const manageLinks = [
  { to: "/knowledge", label: "Knowledge base", icon: BookOpen },
  { to: "/settings", label: "Settings", icon: Settings },
];

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) => `nav-item${isActive ? " is-active" : ""}`}
      onClick={onNavigate}
    >
      <Icon size={18} strokeWidth={2} aria-hidden="true" />
      <span>{item.label}</span>
      {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
    </NavLink>
  );
}

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <aside className={`sidebar${open ? " is-open" : ""}`} aria-label="Sidebar">
      <div className="sidebar-head">
        <Logo />
        <button
          type="button"
          className="icon-btn sidebar-close"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-section-label">Workspace</p>
        {workspaceLinks.map((item) => (
          <NavItem key={item.to} item={item} onNavigate={onClose} />
        ))}

        <p className="nav-section-label">Manage</p>
        {manageLinks.map((item) => (
          <NavItem key={item.to} item={item} onNavigate={onClose} />
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="engine-card">
          <span className="status-dot" aria-hidden="true" />
          <div>
            <strong>AI engine online</strong>
            <small>Gemini · 6.2s avg response</small>
          </div>
        </div>

        <div className="sidebar-user">
          <span className="avatar">{initials}</span>
          <div className="sidebar-user-info">
            <strong>{user.name}</strong>
            <small>{user.role}</small>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={logout}
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
