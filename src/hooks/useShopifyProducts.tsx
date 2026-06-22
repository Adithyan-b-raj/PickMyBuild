import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../data/products";
import {
  fetchVariantsBySku,
  isShopifyConfigured,
  type ShopifyVariant,
} from "../lib/shopify";

interface ShopifyProductsContextValue {
  /** Live variants keyed by SKU (== local product `item`). Empty until loaded. */
  variantsBySku: Map<string, ShopifyVariant>;
  loading: boolean;
  error: string | null;
  /** Whether the app is configured to talk to Shopify at all. */
  configured: boolean;
}

const ShopifyProductsContext = createContext<ShopifyProductsContextValue>({
  variantsBySku: new Map(),
  loading: false,
  error: null,
  configured: false,
});

export function ShopifyProductsProvider({ children }: { children: ReactNode }) {
  const [variantsBySku, setVariantsBySku] = useState<
    Map<string, ShopifyVariant>
  >(new Map());
  const [loading, setLoading] = useState<boolean>(isShopifyConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isShopifyConfigured) return;

    // `loading` already starts true when Shopify is configured (see useState above).
    let cancelled = false;

    fetchVariantsBySku()
      .then((map) => {
        if (!cancelled) {
          setVariantsBySku(map);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load Shopify products.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<ShopifyProductsContextValue>(
    () => ({
      variantsBySku,
      loading,
      error,
      configured: isShopifyConfigured,
    }),
    [variantsBySku, loading, error],
  );

  return (
    <ShopifyProductsContext.Provider value={value}>
      {children}
    </ShopifyProductsContext.Provider>
  );
}

/**
 * Returns the static product with live Shopify data (price, variantId,
 * availability) overlaid when a matching SKU is found. Falls back cleanly to
 * the static record when Shopify is unconfigured or the SKU is missing.
 */
export function useMergedProduct(product: Product): Product {
  const { variantsBySku } = useContext(ShopifyProductsContext);

  return useMemo(() => {
    const variant = variantsBySku.get(product.item);
    if (!variant) return product;
    return {
      ...product,
      variantId: variant.variantId,
      livePrice: variant.price,
      availableForSale: variant.availableForSale,
      shopifyImageUrl: variant.imageUrl,
      shopifyImages: variant.images.length > 0 ? variant.images : undefined,
    };
  }, [product, variantsBySku]);
}

export function useShopifyStatus() {
  const { loading, error, configured } = useContext(ShopifyProductsContext);
  return { loading, error, configured };
}
