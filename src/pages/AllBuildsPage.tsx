import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { products } from "../data/products";
import { ProductCard } from "../components/shared/ProductCard";
import { useCursorHover } from "../hooks/useCustomCursor";

export function AllBuildsPage() {
  const cursor = useCursorHover();

  return (
    <section className="relative min-h-screen w-full bg-white px-6 pt-32 pb-24 md:px-12">
      <div className="mx-auto max-w-screen-2xl">
        <Link
          to="/"
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className="mb-10 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-chrome transition-colors hover:text-crimson"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="mb-12">
          <p className="mb-2 font-display text-sm uppercase tracking-[0.4em] text-crimson">
            All Builds
          </p>
          <h1 className="font-display text-4xl uppercase text-offwhite md:text-6xl">
            Every Model
          </h1>
          <p className="mt-2 font-body text-chrome/70">
            {products.length} builds available — pick your next obsession.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.item} product={product} theme="light" />
          ))}
        </div>
      </div>
    </section>
  );
}
