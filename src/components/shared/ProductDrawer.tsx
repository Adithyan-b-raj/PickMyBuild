import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../../data/products";
import { prebookUrl, formatPrice } from "../../data/config";
import { useMergedProduct } from "../../hooks/useShopifyProducts";
import { createCheckoutUrl } from "../../lib/shopify";
import { useCursorHover } from "../../hooks/useCustomCursor";

interface Props {
  product: Product | null;
  onClose: () => void;
}

function DrawerContent({ product, onClose }: { product: Product; onClose: () => void }) {
  const cursor = useCursorHover();
  const merged = useMergedProduct(product);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const images: string[] =
    merged.shopifyImages && merged.shopifyImages.length > 0
      ? merged.shopifyImages
      : [merged.shopifyImageUrl ?? merged.image];

  // Reset to first image whenever product changes
  useEffect(() => { setActiveIdx(0); }, [product.item]);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasVariant = Boolean(merged.variantId);
  const soldOut = merged.availableForSale === false;
  const displayPrice = formatPrice(merged.livePrice ?? merged.price);

  function prev() { setActiveIdx((i) => (i - 1 + images.length) % images.length); }
  function next() { setActiveIdx((i) => (i + 1) % images.length); }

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
    <div className="flex h-full flex-col overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-chrome/15 px-6 py-4">
        <span className="font-body text-xs uppercase tracking-widest text-chrome/60">
          {product.item}
        </span>
        <button
          type="button"
          onClick={onClose}
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className="rounded-full p-1.5 text-chrome transition-colors hover:text-crimson"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main image */}
      <div className="relative bg-void-soft">
        <img
          key={images[activeIdx]}
          src={images[activeIdx]}
          alt={product.name}
          className="h-72 w-full object-contain p-6 sm:h-80"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              onMouseEnter={cursor.onMouseEnter}
              onMouseLeave={cursor.onMouseLeave}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-void/80 p-1.5 text-offwhite backdrop-blur-sm transition-colors hover:text-crimson"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              onMouseEnter={cursor.onMouseEnter}
              onMouseLeave={cursor.onMouseLeave}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-void/80 p-1.5 text-offwhite backdrop-blur-sm transition-colors hover:text-crimson"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto border-b border-chrome/15 px-6 py-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIdx(i)}
              onMouseEnter={cursor.onMouseEnter}
              onMouseLeave={cursor.onMouseLeave}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                i === activeIdx ? "border-crimson" : "border-chrome/20 hover:border-chrome/50"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain p-1" />
            </button>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="flex flex-1 flex-col gap-6 px-6 py-6">
        <div>
          <h2 className="font-display text-3xl uppercase leading-tight tracking-wide text-offwhite">
            {product.name}
          </h2>
          <p className="mt-1 font-body text-sm text-chrome/60">
            MOC Building Blocks Set · Compatible with major brick brands
          </p>
        </div>

        <div className="rounded-xl border border-chrome/15 bg-void-soft px-4 py-3">
          <p className="font-body text-xs uppercase tracking-widest text-chrome/60">Price</p>
          <p className="mt-0.5 font-display text-4xl text-crimson">{displayPrice}</p>
          <p className="mt-1 font-body text-xs text-chrome/50">Inclusive of all taxes · Free shipping</p>
        </div>

        <div className="mt-auto">
          {hasVariant ? (
            <button
              type="button"
              onClick={handleBuy}
              disabled={loading || soldOut}
              onMouseEnter={cursor.onMouseEnter}
              onMouseLeave={cursor.onMouseLeave}
              className="w-full rounded-full bg-crimson px-6 py-3.5 font-display text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {soldOut ? "Sold Out" : loading ? "Loading…" : "Buy Now"}
            </button>
          ) : (
            <a
              href={prebookUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={cursor.onMouseEnter}
              onMouseLeave={cursor.onMouseLeave}
              className="block w-full rounded-full bg-crimson px-6 py-3.5 text-center font-display text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
            >
              Prebook Now
            </a>
          )}
          {error && <p className="mt-2 font-body text-xs text-crimson">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function ProductDrawer({ product, onClose }: Props) {
  const isOpen = Boolean(product);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-offwhite/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer panel */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-void shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {product && <DrawerContent product={product} onClose={onClose} />}
      </div>
    </>
  );
}
