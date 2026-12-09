import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <div className="not-found">
      <Logo />
      <div className="not-found-card card">
        <span className="empty-icon">
          <Compass size={24} aria-hidden="true" />
        </span>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Link to="/dashboard" className="primary-btn">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
