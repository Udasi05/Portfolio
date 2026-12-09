import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Lift + shadow on hover. Defaults to true when the card is clickable. */
  hover?: boolean;
  /** Amber spine on the left edge. */
  featured?: boolean;
  delay?: number;
  onClick?: () => void;
  ariaLabel?: string;
}

export function Card({
  children,
  className = "",
  hover,
  featured = false,
  delay = 0,
  onClick,
  ariaLabel,
}: CardProps) {
  const interactive = hover ?? Boolean(onClick);
  const reduceMotion = useReducedMotion();

  // Pointer position drives both the CSS spotlight and the 3D tilt.
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [4, -4]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-5, 5]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);

    if (!interactive || reduceMotion) return;
    pointerX.set(x / rect.width);
    pointerY.set(y / rect.height);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    // Links and controls inside a card keep their own keyboard behavior.
    if (
      e.target !== e.currentTarget &&
      (e.target as HTMLElement).closest("a, button, input, select, textarea, [contenteditable='true']")
    ) {
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      whileHover={interactive ? { y: -3, transition: { duration: 0.2 } } : undefined}
      whileTap={onClick ? { scale: 0.992 } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      onKeyDown={handleKey}
      style={
        interactive && !reduceMotion
          ? { rotateX, rotateY, transformPerspective: 900 }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      className={[
        "card-dossier group p-6",
        interactive ? "card-dossier-interactive" : "",
        featured ? "card-dossier-featured" : "",
        className,
      ].join(" ")}
    >
      {children}
    </motion.div>
  );
}
