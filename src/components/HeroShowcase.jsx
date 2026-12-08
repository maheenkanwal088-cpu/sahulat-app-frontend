import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Icon from "./Icon.jsx";
import Stepper from "./Stepper.jsx";
import StatusBadge from "./StatusBadge.jsx";
import CountUp from "./CountUp.jsx";
import { JaliPattern, JaliMandala } from "./Jali.jsx";
import { STATUS_ORDER } from "../utils/services.js";

const LINES = [
  "Looking for a verified provider in DHA",
  "Ahmed accepted your request",
  "Ahmed is on the way, about 12 minutes",
  "Work has started at your place",
  "Paid Rs 1,800 from your wallet",
];

const PINGS = ["New request sent", "Ahmed accepted", "Ahmed is on the way", "Job in progress", "Booking completed"];

// A looping demo of a real booking. It reuses the same Stepper and StatusBadge as the app.
export default function HeroShowcase() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % STATUS_ORDER.length), 2600);
    return () => clearInterval(id);
  }, []);

  // Card tilts towards the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const status = STATUS_ORDER[step];

  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-12 pt-14" onMouseMove={onMove} onMouseLeave={onLeave}>
      <JaliMandala className="absolute left-1/2 top-1/2 -z-10 w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 text-brand opacity-25" />
      <span className="absolute -right-6 top-6 -z-10 h-56 w-56 animate-drift rounded-full bg-gold/40 blur-3xl" />

      <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }} className="relative">
        <div className="overflow-hidden rounded-[30px] bg-white shadow-lift ring-1 ring-white">
          <div className="relative bg-gradient-to-br from-amber-400 to-orange-500 p-5 text-white">
            <JaliPattern className="text-white opacity-20" />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <motion.span
                  className="grid h-12 w-12 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/40"
                  animate={{ rotate: [0, -18, 12, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Icon name="wrench" className="h-6 w-6" />
                </motion.span>
                <div>
                  <p className="font-display text-base font-semibold">AC servicing</p>
                  <p className="text-sm text-white/85">SH-2026-0001 in DHA</p>
                </div>
              </div>
              <StatusBadge status={status} />
            </div>
          </div>

          <div className="space-y-6 p-5">
            <Stepper status={status} />

            <div className="flex items-center gap-3 rounded-2xl bg-paper p-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep font-display text-sm font-semibold text-white">AR</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  Ahmed Raza <Icon name="shieldCheck" className="h-4 w-4 text-brand" />
                </p>
                <div className="relative h-5 overflow-hidden text-sm text-ink/65">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={step}
                      className="absolute inset-x-0 truncate"
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      {LINES[step]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* floating chips around the card */}
        <motion.div
          className="absolute -top-9 left-5 flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-ink/5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-gold to-amber-400 text-ink">
            <Icon name="wallet" className="h-[18px] w-[18px]" />
          </span>
          <div className="leading-tight">
            <p className="text-xs text-ink/55">Wallet balance</p>
            <p className="font-display text-sm font-semibold">Rs <CountUp value={12400} /></p>
          </div>
        </motion.div>

        <motion.div
          className="absolute -bottom-3 -right-2 sm:-right-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <div className="flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white shadow-lift">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-gold">
              <Icon name="bell" className="h-[18px] w-[18px]" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-coral" />
            </span>
            <div className="relative h-9 w-40 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  className="absolute inset-0 flex flex-col justify-center leading-tight"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                >
                  <p className="text-xs text-white/55">Notification</p>
                  <p className="truncate text-sm font-semibold">{PINGS[step]}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
