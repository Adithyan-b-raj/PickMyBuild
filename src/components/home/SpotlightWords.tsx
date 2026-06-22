import { useEffect, useRef } from "react";

const WORDS = [
  { text: "ASSEMBLE", className: "left-[48%] top-[18%] text-[8vw] md:text-[5vw]" },
  { text: "COLLECT", className: "right-[5%] top-[32%] text-[7vw] md:text-[4.5vw]" },
  { text: "DISPLAY", className: "left-[21%] bottom-[20%] text-[7vw] md:text-[4.5vw]" },
  { text: "DRIVE", className: "right-[8%] bottom-[14%] text-[9vw] md:text-[6vw]" },
];

export function SpotlightWords() {
  const maskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    function handleMove(e: MouseEvent) {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        maskRef.current?.style.setProperty("--mx", `${e.clientX}px`);
        maskRef.current?.style.setProperty("--my", `${e.clientY}px`);
        frame = 0;
      });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {WORDS.map((w) => (
        <span
          key={w.text}
          className={`absolute font-display uppercase text-stroke opacity-25 ${w.className}`}
        >
          {w.text}
        </span>
      ))}
      <div
        ref={maskRef}
        className="absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(circle 180px at var(--mx, 50%) var(--my, 50%), white, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(circle 180px at var(--mx, 50%) var(--my, 50%), white, transparent 70%)",
        }}
      >
        {WORDS.map((w) => (
          <span
            key={w.text}
            className={`absolute font-display text-crimson uppercase ${w.className}`}
          >
            {w.text}
          </span>
        ))}
      </div>
    </div>
  );
}
