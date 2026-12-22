export default function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`switch${checked ? " is-on" : ""}`}
      onClick={onChange}
    >
      <span className="switch-thumb" aria-hidden="true" />
    </button>
  );
}
