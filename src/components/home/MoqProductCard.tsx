import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import { MOQ, type Product } from "../../data/products";
import { formatPrice } from "../../data/config";
import { BrickConfetti } from "../shared/BrickConfetti";

export function MoqProductCard({ product }: { product: Product }) {
  const unlocked = product.mockBookedCount >= MOQ;
  const [fireKey, setFireKey] = useState(0);

  useEffect(() => {
    if (!unlocked) return;
    const t = setTimeout(() => setFireKey((k) => k + 1), 400);
    return () => clearTimeout(t);
  }, [unlocked]);

  const pct = Math.min(100, (product.mockBookedCount / MOQ) * 100);

  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl border border-chrome/15 bg-void-soft p-5">
      <BrickConfetti fireKey={fireKey} colors={["#22c55e", "#6B6E74", "#15161A"]} />

      <div className="flex items-center gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-black/30">
          <img src={product.image} alt={product.name} className="h-full w-full object-contain p-1" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm uppercase tracking-wide text-offwhite">
            {product.name}
          </p>
          <p className="font-body text-xs text-chrome/50">
            {product.item} &middot; {formatPrice(product.price)}
          </p>
        </div>
        {unlocked ? (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-green-500/15 px-3 py-1 font-display text-xs uppercase tracking-wide text-green-400">
            <Unlock size={12} /> Unlocked
          </span>
        ) : (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-chrome/10 px-3 py-1 font-display text-xs uppercase tracking-wide text-chrome/60">
            <Lock size={12} /> {MOQ - product.mockBookedCount} to go
          </span>
        )}
      </div>

      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-chrome/10">
          <motion.div
            className={`h-full rounded-full ${unlocked ? "bg-green-500" : "bg-crimson"}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
        <p className="mt-2 font-display text-xs uppercase tracking-widest text-chrome/60">
          {product.mockBookedCount} / {MOQ} booked
        </p>
      </div>
    </div>
  );
}
