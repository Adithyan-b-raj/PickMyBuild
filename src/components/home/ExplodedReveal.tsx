import { useMemo } from "react";
import { motion } from "framer-motion";

const COLS = 6;
const ROWS = 4;

interface ExplodedRevealProps {
  image: string;
  active: boolean;
}

export function ExplodedReveal({ image, active }: ExplodedRevealProps) {
  const bricks = useMemo(() => {
    const tiles = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        tiles.push({
          id: `${r}-${c}`,
          left: (c / COLS) * 100,
          top: (r / ROWS) * 100,
          bgPosX: (c / (COLS - 1)) * 100,
          bgPosY: (r / (ROWS - 1)) * 100,
          offsetX: (Math.random() - 0.5) * 360,
          offsetY: (Math.random() - 0.5) * 360,
          rotate: (Math.random() - 0.5) * 200,
        });
      }
    }
    return tiles;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image]);

  return (
    <div className="absolute inset-0">
      {bricks.map((brick, i) => (
        <motion.div
          key={brick.id}
          className="absolute"
          style={{
            left: `${brick.left}%`,
            top: `${brick.top}%`,
            width: `${100 / COLS}%`,
            height: `${100 / ROWS}%`,
            backgroundImage: `url(${image})`,
            backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
            backgroundPosition: `${brick.bgPosX}% ${brick.bgPosY}%`,
          }}
          initial={false}
          animate={
            active
              ? { x: 0, y: 0, opacity: 1, rotate: 0 }
              : { x: brick.offsetX, y: brick.offsetY, opacity: 0, rotate: brick.rotate }
          }
          transition={{ duration: 0.6, ease: "easeOut", delay: active ? i * 0.012 : 0 }}
        />
      ))}
    </div>
  );
}
