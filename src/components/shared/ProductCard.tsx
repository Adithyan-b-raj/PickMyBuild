import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";
import { formatPrice } from "../../data/config";
import { useCursorHover } from "../../hooks/useCustomCursor";
import { useMergedProduct } from "../../hooks/useShopifyProducts";
import { createCheckoutUrl } from "../../lib/shopify";

export function ProductCard({
  product,
  theme = "dark",
}: {
  product: Product;
  theme?: "dark" | "light";
}) {
  const cursor = useCursorHover();
  const merged = useMergedProduct(product);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasVariant = Boolean(merged.variantId);
  const soldOut = merged.availableForSale === false;
  const displayPrice = formatPrice(merged.livePrice ?? merged.price);

  async function handleBuy(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!merged.variantId || loading) return;
    setLoading(true);
    setError(null);
    try {
      const checkoutUrl = await createCheckoutUrl(merged.variantId);
      window.location.href = checkoutUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed. Try again.");
      setLoading(false);
    }
  }

  return (
    <Link
      to={`/builds/${product.item}`}
      onMouseEnter={cursor.onMouseEnter}
      onMouseLeave={cursor.onMouseLeave}
      className={`group flex flex-col overflow-hidden rounded-2xl border p-6 transition-colors hover:border-crimson/60 ${
        theme === "light"
          ? "border-black/10 bg-white"
          : "border-chrome/15 bg-void-soft"
      }`}
    >
      <div
        className={`aspect-square w-full overflow-hidden rounded-xl ${
          theme === "light" ? "bg-black/5" : "bg-black/30"
        }`}
      >
        <img
          src={merged.shopifyImageUrl ?? product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <span className="mt-4 font-body text-xs uppercase tracking-widest text-chrome/60">
        {product.item}
      </span>
      <h3 className="font-display text-xl leading-tight uppercase tracking-wide text-offwhite">
        {product.name}
      </h3>
      <div className="mt-4 flex items-center justify-between gap-4">
        <span className="font-display text-2xl text-crimson">{displayPrice}</span>

        {hasVariant ? (
          <button
            type="button"
            onClick={handleBuy}
            disabled={loading || soldOut}
            onMouseEnter={cursor.onMouseEnter}
            onMouseLeave={cursor.onMouseLeave}
            className="rounded-full border border-offwhite/30 px-5 py-2 font-display text-sm whitespace-nowrap uppercase tracking-widest text-offwhite transition-colors hover:border-crimson hover:text-crimson disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-offwhite/30 disabled:hover:text-offwhite"
          >
            {soldOut ? "Sold Out" : loading ? "Loading\u2026" : "Buy Now"}
          </button>
                                ) : (
                                  <span
                                    className="rounded-full border border-offwhite/20 px-5 py-2 font-display text-sm whitespace-nowrap uppercase tracking-widest text-chrome/40 cursor-not-allowed"
                                  >
                                    Available Soon
                                  </span>
                                )}
      </div>
      {error && <p className="mt-2 font-body text-xs text-crimson">{error}</p>}
    </Link>
  );
}
