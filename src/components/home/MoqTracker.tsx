import { products } from "../../data/products";
import { MoqProductCard } from "./MoqProductCard";

export function MoqTracker() {
  return (
    <section id="moq-tracker" className="relative bg-void px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 font-display text-sm uppercase tracking-[0.4em] text-crimson">
            Prebook → MOQ 10 → Shipped
          </p>
          <h2 className="font-display text-4xl uppercase text-offwhite md:text-6xl">
            Production Tracker
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-chrome/70">
            Every model needs 10 prebooks before we place the bulk import order. Watch the bar
            fill — once it hits 10/10, that build is locked in for shipping.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <MoqProductCard key={p.item} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
