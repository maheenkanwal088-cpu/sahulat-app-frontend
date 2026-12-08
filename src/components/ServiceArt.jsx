import { motion } from "framer-motion";
import Icon from "./Icon.jsx";
import { JaliPattern } from "./Jali.jsx";
import { serviceFor } from "../utils/services.js";

// Each service icon has its own little loop: a wrench turns, a heart beats, a bolt flickers, a book tilts
const LOOP = {
  "Home Services": { rotate: [0, -20, 14, 0] },
  Health: { scale: [1, 1.2, 1, 1.14, 1] },
  Bills: { opacity: [1, 0.5, 1, 0.75, 1], scale: [1, 1.08, 1] },
  Tutoring: { rotate: [0, -9, 0, 9, 0], y: [0, -5, 0] },
};

export default function ServiceArt({ category, className = "h-40" }) {
  const s = serviceFor(category);
  return (
    <div className={`relative w-full overflow-hidden rounded-[22px] bg-gradient-to-br ${s.grad} ${className}`}>
      <JaliPattern className="text-white opacity-20" />
      <span className="absolute -left-10 -top-10 h-32 w-32 animate-drift rounded-full bg-white/25 blur-xl" />
      <span className="absolute -bottom-12 right-2 h-40 w-40 rounded-full bg-black/10" />
      <div className="absolute inset-0 grid place-items-center">
        <motion.span
          className="grid h-[72px] w-[72px] place-items-center rounded-[22px] bg-white/25 text-white shadow-lg ring-1 ring-white/40 backdrop-blur"
          animate={LOOP[category] || { y: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon name={s.icon} className="h-9 w-9" />
        </motion.span>
      </div>
    </div>
  );
}
