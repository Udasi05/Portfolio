import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

interface Burst {
  id: number;
  x: number;
  y: number;
  dark: boolean;
}

const BURST_LIFETIME = 700;
const MAX_BURSTS = 6;
const SPOKE_COUNT = 8;
const SPOKE_LENGTHS = ["20px", "14px"];

function spokeStyle(index: number): CSSProperties {
  return {
    "--a": `${index * 45}deg`,
    "--len": SPOKE_LENGTHS[index % SPOKE_LENGTHS.length],
    "--d": `${index * 8}ms`,
  } as unknown as CSSProperties;
}

/** Eight-spoke ink burst at the pointer on every primary click. */
export function ClickRipple() {
  const reduceMotion = useReducedMotion();
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (reduceMotion) return;

    let nextId = 0;
    const timers = new Set<number>();

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;

      const target = event.target as Element | null;
      const dark = Boolean(target?.closest?.('[data-burst-theme="dark"]'));
      const id = nextId++;

      setBursts((prev) => [
        ...prev.slice(-(MAX_BURSTS - 1)),
        { id, x: event.clientX, y: event.clientY, dark },
      ]);

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((burst) => burst.id !== id));
        timers.delete(timer);
      }, BURST_LIFETIME);
      timers.add(timer);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {bursts.map((burst) => (
        <span
          key={burst.id}
          className="click-burst"
          data-dark={burst.dark}
          style={{ left: burst.x, top: burst.y }}
        >
          {Array.from({ length: SPOKE_COUNT }, (_, index) => (
            <span key={index} className="click-burst-spoke" style={spokeStyle(index)} />
          ))}
        </span>
      ))}
    </div>
  );
}

export default ClickRipple;
