import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface CountUpProps {
  value: number;
  decimals?: number;
  /** Left-pad the integer part, e.g. pad={2} renders 09. */
  pad?: number;
  suffix?: string;
  className?: string;
}

/** Counts up once the number scrolls into view. */
export function CountUp({ value, decimals = 0, pad = 0, suffix = "", className }: CountUpProps) {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setAnimated(latest),
    });

    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  const display = reduceMotion ? value : animated;
  const formatted = display.toFixed(decimals);
  const text = pad > 0 ? formatted.padStart(pad, "0") : formatted;

  return (
    <span ref={ref} className={className}>
      {text}
      {suffix}
    </span>
  );
}

export default CountUp;
