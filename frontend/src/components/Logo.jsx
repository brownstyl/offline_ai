import { MessageSquareText } from "lucide-react";

export default function Logo({ compact = false }) {
  return (
    <div className="brand">
      <span className="brand-mark" aria-hidden="true">
        <MessageSquareText size={20} strokeWidth={2.4} />
      </span>
      {!compact && (
        <span className="brand-text">
          <strong>NexusSMS</strong>
          <small>Offline AI assistant</small>
        </span>
      )}
    </div>
  );
}
