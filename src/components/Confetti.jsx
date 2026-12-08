import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#FFB21E", "#0B7A75", "#2DD4BF", "#FF5A7A", "#ffffff"];

// A short burst of falling pieces, shown after a successful payment
export default function Confetti({ count = 36 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 560,
        fall: 260 + Math.random() * 320,
        rot: Math.random() * 720 - 360,
        size: 6 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.15,
        round: i % 3 === 0,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 top-1/3 z-[60] flex justify-center" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute block ${p.round ? "rounded-full" : "rounded-sm"}`}
          style={{ width: p.size, height: p.size * (p.round ? 1 : 0.5), background: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
          animate={{ x: p.x, y: [0, -120, p.fall], opacity: [1, 1, 0], rotate: p.rot, scale: 1 }}
          transition={{ duration: 2.2, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
