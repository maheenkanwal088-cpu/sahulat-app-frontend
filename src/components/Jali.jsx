import { useId } from "react";

// Jali = the carved lattice screens in Mughal and Sindhi architecture.
// It is the visual signature of Sahulat, drawn as plain SVG so it needs no image files.

// Repeating lattice. Colour comes from the parent's text colour (currentColor).
export function JaliPattern({ className = "" }) {
  const id = useId();
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M28 3l25 25-25 25L3 28z" />
            <rect x="12" y="12" width="32" height="32" />
          </g>
          <circle cx="28" cy="28" r="2.4" fill="currentColor" />
          <circle cx="0" cy="0" r="2" fill="currentColor" />
          <circle cx="56" cy="0" r="2" fill="currentColor" />
          <circle cx="0" cy="56" r="2" fill="currentColor" />
          <circle cx="56" cy="56" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// Slowly turning 8-fold star, used as a large decorative ornament
export function JaliMandala({ className = "" }) {
  const squares = [0, 22.5, 45, 67.5];
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="0 0 400 400" className={`pointer-events-none ${className}`} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <g className="origin-center animate-spin-slow" style={{ transformOrigin: "200px 200px" }}>
          {squares.map((a) => (
            <rect key={a} x="60" y="60" width="280" height="280" transform={`rotate(${a} 200 200)`} />
          ))}
          <circle cx="200" cy="200" r="196" />
          <circle cx="200" cy="200" r="140" />
        </g>
        <g className="origin-center animate-spin-slow-reverse" style={{ transformOrigin: "200px 200px" }}>
          {petals.map((a) => (
            <ellipse key={a} cx="200" cy="96" rx="22" ry="64" transform={`rotate(${a} 200 200)`} />
          ))}
          <circle cx="200" cy="200" r="64" />
          <circle cx="200" cy="200" r="28" />
        </g>
      </g>
    </svg>
  );
}
