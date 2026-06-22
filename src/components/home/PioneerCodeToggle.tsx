import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, PartyPopper } from "lucide-react";
import { PIONEER_CODES } from "../../data/config";
import { BrickConfetti } from "../shared/BrickConfetti";
import { useCursorHover } from "../../hooks/useCustomCursor";

export function PioneerCodeToggle() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "valid" | "invalid">("idle");
  const [message, setMessage] = useState("");
  const [fireKey, setFireKey] = useState(0);
  const cursor = useCursorHover();

  function handleApply() {
    const normalized = code.trim().toUpperCase();
    const result = PIONEER_CODES[normalized];
    if (result) {
      setStatus("valid");
      setMessage(result.message);
      setFireKey((k) => k + 1);
    } else {
      setStatus("invalid");
      setMessage("");
    }
  }

  return (
    <div className="relative mt-10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={cursor.onMouseEnter}
        onMouseLeave={cursor.onMouseLeave}
        className="flex items-center gap-2 font-display text-sm uppercase tracking-widest text-chrome transition-colors hover:text-crimson"
      >
        Got a PickMyBuild Pioneer Code?
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="relative mt-4 flex items-center gap-3 pb-2">
              <motion.input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setStatus("idle");
                }}
                placeholder="ENTER CODE"
                animate={status === "invalid" ? { x: [0, -8, 8, -8, 0] } : { x: 0 }}
                className={`w-full border-b bg-transparent py-2 font-display text-lg uppercase tracking-widest text-offwhite outline-none transition-colors placeholder:text-chrome/30 ${
                  status === "valid"
                    ? "border-green-500"
                    : status === "invalid"
                      ? "border-red-500"
                      : "border-chrome/30 focus:border-crimson"
                }`}
              />
              <button
                type="button"
                onClick={handleApply}
                onMouseEnter={cursor.onMouseEnter}
                onMouseLeave={cursor.onMouseLeave}
                className="shrink-0 rounded-full border border-offwhite/30 px-5 py-2 font-display text-sm uppercase tracking-widest text-offwhite transition-colors hover:border-crimson hover:text-crimson"
              >
                Apply
              </button>
              <BrickConfetti fireKey={fireKey} colors={["#22c55e", "#6B6E74", "#15161A"]} />
            </div>

            <AnimatePresence>
              {status === "valid" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="mt-2 flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-4 py-2 font-display text-sm uppercase tracking-wide text-green-400"
                >
                  <PartyPopper size={16} />
                  {message}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
