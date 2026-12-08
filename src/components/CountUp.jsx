import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

// Counts a number up when it scrolls into view, and from the old value to the new one on updates
export default function CountUp({ value = 0, duration = 1100, prefix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(prev.current, value, {
      duration: duration / 1000,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [inView, value, duration]);

  return <span ref={ref}>{prefix}{display.toLocaleString()}</span>;
}
