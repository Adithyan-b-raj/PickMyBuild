import { motion } from "framer-motion";
import { useMemo } from "react";

const DEFAULT_COLORS = ["#E10600", "#6B6E74", "#15161A"];

interface BrickConfettiProps {
  /** Increment this number to (re)trigger a burst. 0 = inactive. */
  fireKey: number;
  colors?: string[];
  count?: number;
}

export function BrickConfetti({ fireKey, colors = DEFAULT_COLORS, count = 28 }: BrickConfettiProps) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 320,
      y: (Math.random() - 0.5) * 200 - 60,
      rotate: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.8,
      color: colors[i % colors.length],
      delay: Math.random() * 0.15,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fireKey]);

  if (fireKey === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible">
      {particles.map((p) => (
        <motion.span
          key={`${fireKey}-${p.id}`}
          className="absolute top-1/2 left-1/2 block h-2.5 w-2.5"
          style={{ backgroundColor: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: p.scale }}
          animate={{ x: p.x, y: p.y, opacity: 0, rotate: p.rotate }}
          transition={{ duration: 1.1, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
