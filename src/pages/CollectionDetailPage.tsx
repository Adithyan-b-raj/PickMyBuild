import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getCollection } from "../data/collections";
import { products } from "../data/products";
import { ProductCard } from "../components/shared/ProductCard";
import { useCursorHover } from "../hooks/useCustomCursor";

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const cursor = useCursorHover();
  const collection = slug ? getCollection(slug) : undefined;

  if (!collection) {
    return <Navigate to="/" replace />;
  }

  const collectionProducts = products.filter((p) =>
    collection.productItemCodes.includes(p.item),
  );

  return (
    <section className="relative min-h-screen w-full bg-void px-6 pt-32 pb-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className="mb-10 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-chrome transition-colors hover:text-crimson"
        >
          <ArrowLeft size={16} /> Back to all builds
        </Link>

        <div className="relative mb-12 overflow-hidden rounded-3xl border border-chrome/15">
          <img
            src={collection.anchorImage}
            alt={collection.name}
            className="h-64 w-full object-cover object-center opacity-50 md:h-80"
          />
          <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-void via-void/40 to-transparent p-8">
            <p className="mb-2 font-display text-sm uppercase tracking-[0.4em] text-crimson">
              Collection
            </p>
            <h1 className="font-display text-4xl uppercase text-offwhite md:text-6xl">
              {collection.name}
            </h1>
            <p className="mt-2 max-w-lg font-body text-chrome/70">{collection.tagline}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collectionProducts.map((product) => (
            <ProductCard key={product.item} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
