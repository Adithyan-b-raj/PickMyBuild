// Minimal Shopify Storefront API client.
//
// Uses the public Storefront access token (safe to expose in the browser).
// Do NOT use the Admin API token here.

const STOREFRONT_API_VERSION = "2024-10";

const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as
  | string
  | undefined;
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN as
  | string
  | undefined;

/** True when both env vars are present, i.e. live commerce can be attempted. */
export const isShopifyConfigured = Boolean(STORE_DOMAIN && STOREFRONT_TOKEN);

interface GraphQLResponse<T> {
  data?: T;
  errors?: { message: string }[];
}

async function storefrontFetch<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  if (!STORE_DOMAIN || !STOREFRONT_TOKEN) {
    throw new Error(
      "Shopify is not configured. Set VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN.",
    );
  }

  const endpoint = `https://${STORE_DOMAIN}/api/${STOREFRONT_API_VERSION}/graphql.json`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new Error(`Shopify request failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as GraphQLResponse<T>;

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }
  if (!json.data) {
    throw new Error("Shopify returned no data.");
  }
  return json.data;
}

/** A single purchasable variant, keyed in the app by its SKU. */
export interface ShopifyVariant {
  variantId: string;
  sku: string;
  price: number;
  currencyCode: string;
  availableForSale: boolean;
  imageUrl?: string;
  images: string[];
  title: string;
}

interface ProductsQueryResult {
  products: {
    edges: {
      node: {
        title: string;
        featuredImage: { url: string } | null;
        images: { edges: { node: { url: string; altText: string | null } }[] };
        variants: {
          edges: {
            node: {
              id: string;
              sku: string | null;
              availableForSale: boolean;
              price: { amount: string; currencyCode: string };
            };
          }[];
        };
      };
    }[];
  };
}

const PRODUCTS_QUERY = /* GraphQL */ `
  query Products($first: Int!) {
    products(first: $first) {
      edges {
        node {
          title
          featuredImage {
            url
          }
          images(first: 10) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 25) {
            edges {
              node {
                id
                sku
                availableForSale
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

/**
 * Fetches all products and flattens them into a map keyed by variant SKU.
 * SKU is the join key between Shopify and the local product catalogue.
 */
export async function fetchVariantsBySku(): Promise<
  Map<string, ShopifyVariant>
> {
  const data = await storefrontFetch<ProductsQueryResult>(PRODUCTS_QUERY, {
    first: 250,
  });

  const bySku = new Map<string, ShopifyVariant>();

  for (const productEdge of data.products.edges) {
    const product = productEdge.node;
    for (const variantEdge of product.variants.edges) {
      const variant = variantEdge.node;
      if (!variant.sku) continue;
      bySku.set(variant.sku, {
        variantId: variant.id,
        sku: variant.sku,
        price: Number(variant.price.amount),
        currencyCode: variant.price.currencyCode,
        availableForSale: variant.availableForSale,
        imageUrl: product.featuredImage?.url,
        images: product.images.edges.map((e) => e.node.url),
        title: product.title,
      });
    }
  }

  return bySku;
}

interface CartCreateResult {
  cartCreate: {
    cart: { checkoutUrl: string } | null;
    userErrors: { message: string }[];
  };
}

const CART_CREATE_MUTATION = /* GraphQL */ `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        checkoutUrl
      }
      userErrors {
        message
      }
    }
  }
`;

/**
 * Creates a cart with a single variant and returns the hosted Shopify
 * checkout URL. Shopify handles UPI / cards / net banking / COD / taxes.
 */
export async function createCheckoutUrl(
  variantId: string,
  quantity = 1,
): Promise<string> {
  const data = await storefrontFetch<CartCreateResult>(CART_CREATE_MUTATION, {
    lines: [{ merchandiseId: variantId, quantity }],
  });

  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length) {
    throw new Error(userErrors.map((e) => e.message).join("; "));
  }
  if (!cart?.checkoutUrl) {
    throw new Error("Shopify did not return a checkout URL.");
  }
  return cart.checkoutUrl;
}
