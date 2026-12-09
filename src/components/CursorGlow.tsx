import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const SIZE = 520;

/** Soft glass light that trails the pointer. Disabled on touch and reduced motion. */
export function CursorGlow() {
  const reduceMotion = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-SIZE);
  const y = useMotionValue(-SIZE);
  const springX = useSpring(x, { stiffness: 90, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 90, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (reduceMotion) return;

    let isDark: boolean | null = null;

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX - SIZE / 2);
      y.set(event.clientY - SIZE / 2);

      // Same dark-surface marker the click burst uses, so both effects agree.
      const target = event.target as Element | null;
      const dark = Boolean(target?.closest?.('[data-burst-theme="dark"]'));
      if (dark !== isDark) {
        isDark = dark;
        glowRef.current?.setAttribute("data-theme", dark ? "dark" : "light");
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <motion.div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow"
      data-theme="light"
      style={{ x: springX, y: springY }}
    />
  );
}

export default CursorGlow;
