import { motion } from "framer-motion";
import Icon from "./Icon.jsx";
import { JaliPattern } from "./Jali.jsx";

// Friendly empty screen with a floating icon and a call to action
export default function EmptyState({ icon = "list", title, text, action, tone = "brand" }) {
  const grad = tone === "gold" ? "from-gold to-amber-500 shadow-gold text-ink" : "from-brand to-brand-deep shadow-glow text-white";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="card relative flex flex-col items-center overflow-hidden py-14 text-center"
    >
      <JaliPattern className="text-brand opacity-[0.07]" />
      <span className={`relative grid h-16 w-16 animate-float place-items-center rounded-3xl bg-gradient-to-br ${grad}`}>
        <Icon name={icon} className="h-7 w-7" />
      </span>
      <p className="relative mt-6 font-display text-xl font-semibold">{title}</p>
      <p className="relative mt-2 max-w-sm text-ink/65">{text}</p>
      {action && <div className="relative mt-6">{action}</div>}
    </motion.div>
  );
}
