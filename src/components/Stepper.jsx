import { motion } from "framer-motion";
import Icon from "./Icon.jsx";
import { STATUS_ORDER, STATUS_ICON } from "../utils/services.js";

// Five circles joined by a track that fills up as the booking moves forward
export default function Stepper({ status }) {
  if (status === "Cancelled") {
    return (
      <p className="animate-rise flex items-center gap-3 rounded-2xl bg-coral-soft px-4 py-3 text-sm font-semibold text-coral-deep ring-1 ring-coral/30">
        <Icon name="x" className="h-5 w-5" /> This booking was cancelled.
      </p>
    );
  }

  const current = STATUS_ORDER.indexOf(status);
  const last = STATUS_ORDER.length - 1;

  return (
    <div className="relative" role="group" aria-label="Booking progress">
      {/* grey track and the coloured fill on top of it (circle centres sit at 10% and 90%) */}
      <div className="absolute left-[10%] right-[10%] top-5 h-1.5 -translate-y-1/2 rounded-full bg-ink/10" />
      <motion.div
        className="absolute left-[10%] top-5 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand to-brand-glow"
        initial={{ width: 0 }}
        animate={{ width: `${(Math.max(current, 0) / last) * 80}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      <ol className="relative grid grid-cols-5">
        {STATUS_ORDER.map((step, i) => {
          const done = i < current;
          const isCurrent = i === current;
          return (
            <li key={step} className="flex flex-col items-center" aria-current={isCurrent ? "step" : undefined}>
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: isCurrent ? 1.12 : 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.08 }}
                className={`relative z-10 grid h-10 w-10 place-items-center rounded-full ${
                  done
                    ? "bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow"
                    : isCurrent
                      ? "animate-pulse-ring bg-gradient-to-br from-gold to-amber-400 text-ink shadow-gold"
                      : "border-2 border-ink/15 bg-white text-ink/30"
                }`}
              >
                <Icon name={done ? "check" : STATUS_ICON[step]} className="h-[18px] w-[18px]" />
              </motion.span>
              <span
                className={`mt-2.5 px-0.5 text-center text-[11px] leading-tight transition-colors duration-500 sm:text-xs ${
                  isCurrent ? "font-bold text-ink" : done ? "font-semibold text-ink/80" : "text-ink/45"
                }`}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
