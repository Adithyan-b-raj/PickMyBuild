import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface CursorContextValue {
  onEnter: () => void;
  onLeave: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  onEnter: () => {},
  onLeave: () => {},
});

export function useCursorHover() {
  const ctx = useContext(CursorContext);
  return { onMouseEnter: ctx.onEnter, onMouseLeave: ctx.onLeave };
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 32 });
  const springY = useSpring(y, { stiffness: 400, damping: 32 });
  const hoverRef = useRef(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  const onEnter = () => {
    hoverRef.current += 1;
    setVariant("hover");
  };
  const onLeave = () => {
    hoverRef.current = Math.max(0, hoverRef.current - 1);
    if (hoverRef.current === 0) setVariant("default");
  };

  // Local state for variant lives outside React render cycle for perf;
  // Framer Motion's `animate` prop reacts to a ref-stored variant via a tiny wrapper.
  const variantState = useRef<"default" | "hover">("default");
  const dotRef = useRef<HTMLDivElement>(null);

  function setVariant(v: "default" | "hover") {
    variantState.current = v;
    const el = dotRef.current;
    if (!el) return;
    if (v === "hover") {
      el.style.width = "64px";
      el.style.height = "64px";
      el.style.borderRadius = "8px";
      el.style.border = "1.5px solid #ffffff";
      el.style.background = "transparent";
    } else {
      el.style.width = "12px";
      el.style.height = "12px";
      el.style.borderRadius = "9999px";
      el.style.border = "none";
      el.style.background = "var(--color-offwhite)";
    }
  }

  return (
    <CursorContext.Provider value={{ onEnter, onLeave }}>
      {children}
      <motion.div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference hidden md:block"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: 12,
          height: 12,
          borderRadius: "9999px",
          background: "#ffffff",
          transition: "width 0.25s ease, height 0.25s ease, border-radius 0.25s ease, background 0.25s ease, border 0.25s ease",
        }}
      />
    </CursorContext.Provider>
  );
}
