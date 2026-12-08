import Icon from "./Icon.jsx";

// Label + optional left icon around an input. The label wraps the input so clicking the text focuses it.
export default function Field({ label, icon, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-semibold text-ink/80">{label}</span>
      <span className="relative block">
        {icon && <Icon name={icon} className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/40" />}
        {children}
      </span>
    </label>
  );
}
