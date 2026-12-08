import { Link } from "react-router-dom";

// Logo mark: an 8-point star (two squares) on a deep-sea tile, with the Urdu word under the name
export function LogoMark({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B7A75" />
          <stop offset="1" stopColor="#06424B" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#lm-bg)" />
      <rect x="14" y="14" width="20" height="20" fill="#FFB21E" />
      <rect x="14" y="14" width="20" height="20" fill="#FFB21E" transform="rotate(45 24 24)" />
      <circle cx="24" cy="24" r="5" fill="#06424B" />
    </svg>
  );
}

export default function Logo({ to = "/", light = false, className = "" }) {
  return (
    <Link to={to} className={`group flex items-center gap-3 ${className}`} aria-label="Sahulat home">
      <span className="transition duration-500 group-hover:rotate-[45deg]">
        <LogoMark />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold ${light ? "text-white" : "text-brand-deep"}`}>Sahulat</span>
        <span className={`mt-1 block font-urdu text-sm ${light ? "text-gold" : "text-gold-deep"}`}>سہولت</span>
      </span>
    </Link>
  );
}
