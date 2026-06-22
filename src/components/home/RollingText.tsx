import { motion } from "framer-motion";

const ITEMS = ["LET'S BUILD", "LET'S COLLECT", "LET'S DRIVE"];

export function RollingText() {
  const loopItems = [...ITEMS, ...ITEMS];

  return (
    <div className="relative h-full max-h-[60vh] w-full overflow-hidden md:max-h-none">
      <motion.div
        className="flex flex-col"
        animate={{ y: ["0%", "-50%"] }}
        transition={{ duration: 14, ease: "linear", repeat: Infinity }}
      >
        {loopItems.map((text, i) => (
          <span
            key={i}
            className="py-4 text-center font-display text-[15vw] uppercase leading-none text-stroke md:py-6 md:text-[6vw]"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
