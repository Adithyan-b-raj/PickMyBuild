import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { getProduct } from "../data/products";
import { formatPrice } from "../data/config";
import { useMergedProduct } from "../hooks/useShopifyProducts";
import { createCheckoutUrl } from "../lib/shopify";
import { useCursorHover } from "../hooks/useCustomCursor";

export function ProductDetailPage() {
  const { item } = useParams<{ item: string }>();
  const staticProduct = item ? getProduct(item) : undefined;

  if (!staticProduct) return <Navigate to="/builds" replace />;

  return <Detail product={staticProduct} />;
}

function Detail({ product }: { product: ReturnType<typeof getProduct> & object }) {
  const cursor = useCursorHover();
  const merged = useMergedProduct(product!);

  const galleryImages: string[] =
    merged.shopifyImages && merged.shopifyImages.length > 0
      ? merged.shopifyImages
      : [merged.shopifyImageUrl ?? merged.image];

  const heroImage = merged.heroImage;
  const images: string[] = heroImage ? [heroImage, ...galleryImages] : galleryImages;

  const [activeIdx, setActiveIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasVariant = Boolean(merged.variantId);
  const soldOut = merged.availableForSale === false;
  const displayPrice = formatPrice(merged.livePrice ?? merged.price);

  function prev() { setActiveIdx((i) => (i - 1 + images.length) % images.length); }
  function next() { setActiveIdx((i) => (i + 1) % images.length); }

  const heroInitial =
    activeIdx === 0
      ? { scale: 0.15, x: -320, y: 100, opacity: 0.5 }
      : { x: -200, opacity: 0 };
  const heroFinal = { scale: 1, x: 0, y: 0, opacity: 1 };

  async function handleBuy() {
    if (!merged.variantId || loading) return;
    setLoading(true);
    setError(null);
    try {
      const url = await createCheckoutUrl(merged.variantId);
      window.location.href = url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed. Try again.");
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen w-full bg-white px-6 pt-28 pb-24 md:px-12">
      <div className="mx-auto max-w-10xl">
        {/* Back */}
        <Link
          to="/builds"
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className="relative z-20 mb-10 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-chrome transition-colors hover:text-crimson"
        >
          <ArrowLeft size={16} /> All Builds
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {/* ── Image gallery ── */}
          <div className="flex flex-col gap-4">
            {/* Hero image (background-removed render) */}
            {heroImage && (
              <div className="relative -mt-65">
                <motion.img
                  key={images[activeIdx]}
                  src={images[activeIdx]}
                  alt={merged.name}
                  initial={heroInitial}
                  animate={heroFinal}
                  transition={
                    activeIdx === 0
                      ? { duration: 3, ease: [0.16, 1, 0.3, 1] }
                      : { duration: 0.8, ease: "easeOut" }
                  }
                  style={{ transformOrigin: "top left" }}
                  className="h-auto w-full object-contain"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      onMouseEnter={cursor.onMouseEnter}
                      onMouseLeave={cursor.onMouseLeave}
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-chrome/20 bg-void/90 p-2 text-offwhite backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      onMouseEnter={cursor.onMouseEnter}
                      onMouseLeave={cursor.onMouseLeave}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-chrome/20 bg-void/90 p-2 text-offwhite backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>
            )}

            {heroImage ? (
              /* Thumbnails (in place of the old "More Images" toggle) */
              images.length > 1 && (
                <div className="-mt-54 flex gap-3 overflow-x-auto pb-1">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      onMouseEnter={cursor.onMouseEnter}
                      onMouseLeave={cursor.onMouseLeave}
                      className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                        i === activeIdx
                          ? "border-crimson"
                          : "border-transparent hover:border-chrome/30"
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-contain p-2" />
                    </button>
                  ))}
                </div>
              )
            ) : (
              <>
                {/* Main image */}
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    key={images[activeIdx]}
                    src={images[activeIdx]}
                    alt={merged.name}
                    className="h-80 w-full object-contain p-8 sm:h-[420px]"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prev}
                        onMouseEnter={cursor.onMouseEnter}
                        onMouseLeave={cursor.onMouseLeave}
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-chrome/20 bg-void/90 p-2 text-offwhite backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        onMouseEnter={cursor.onMouseEnter}
                        onMouseLeave={cursor.onMouseLeave}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-chrome/20 bg-void/90 p-2 text-offwhite backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson"
                      >
                        <ChevronRight size={20} />
                      </button>
                      {/* Dot indicator */}
                      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                        {images.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActiveIdx(i)}
                            className={`h-1.5 rounded-full transition-all ${
                              i === activeIdx ? "w-5 bg-crimson" : "w-1.5 bg-chrome/40"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setActiveIdx(i)}
                        onMouseEnter={cursor.onMouseEnter}
                        onMouseLeave={cursor.onMouseLeave}
                        className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                          i === activeIdx
                            ? "border-crimson"
                            : "border-transparent hover:border-chrome/30"
                        }`}
                      >
                        <img src={src} alt="" className="h-full w-full object-contain p-2" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* ── Product info ── */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.35em] text-chrome/50">
                {merged.item}
              </p>
              <h1 className="mt-2 font-display text-4xl uppercase leading-tight tracking-wide text-offwhite sm:text-5xl">
                {merged.name}
              </h1>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white px-6 py-5">
              <p className="font-body text-xs uppercase tracking-widest text-chrome/50">Price</p>
              <p className="mt-1 font-display text-5xl text-crimson">{displayPrice}</p>
              <p className="mt-2 font-body text-sm text-chrome/60">
                Inclusive of all taxes · Free shipping across India
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white px-6 py-5">
              <p className="font-body text-xs uppercase tracking-widest text-chrome/50">What's included</p>
              <ul className="flex flex-col gap-1.5 font-body text-sm text-chrome">
                <li>· MOC Building Blocks set with all pieces</li>
                <li>· Step-by-step instruction manual</li>
                <li>· Compatible with major brick brands</li>
                <li>· Display stand included</li>
              </ul>
            </div>

            <div className="mt-auto flex flex-col gap-3">
              {hasVariant ? (
                <button
                  type="button"
                  onClick={handleBuy}
                  disabled={loading || soldOut}
                  onMouseEnter={cursor.onMouseEnter}
                  onMouseLeave={cursor.onMouseLeave}
                  className="w-full rounded-full bg-crimson py-4 font-display text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {soldOut ? "Sold Out" : loading ? "Loading…" : "Buy Now"}
                </button>
              ) : (
                <span className="block w-full rounded-full border border-offwhite/20 bg-offwhite/5 py-4 text-center font-display text-sm uppercase tracking-widest text-chrome/40 cursor-not-allowed">
                  Available Soon
                </span>
              )}
              {error && <p className="font-body text-xs text-crimson">{error}</p>}
              <p className="text-center font-body text-xs text-chrome/40">
                Secure checkout · Powered by Shopify
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
