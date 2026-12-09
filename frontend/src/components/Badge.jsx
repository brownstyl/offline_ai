const tones = {
  success: "success",
  warning: "warning",
  danger: "danger",
  info: "info",
  neutral: "neutral",
  blue: "info",
};

export default function Badge({ tone = "neutral", children, className = "" }) {
  return (
    <span className={`badge is-${tones[tone] || "neutral"} ${className}`.trim()}>
      {children}
    </span>
  );
}
