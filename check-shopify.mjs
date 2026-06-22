// Temporary verification script: lists which local catalog SKUs are connected in Shopify.
// Reads .env.local for credentials (never prints the token).
import { readFileSync } from "node:fs";

const API_VERSION = "2024-10";

// Local catalog (item code === Shopify variant SKU) from src/data/products.ts
const CATALOG = [
  ["M03231", "Mazda RX-7 FD Version 2"],
  ["M03183", "Toyota FJ Cruiser"],
  ["M03116", "BMW M1"],
  ["M03068", "Mitsubishi Lancer Evolution III"],
  ["M03131", "Audi R8 GT3"],
  ["M03040E", "Dodge Challenger [Black]"],
  ["M03262", "Nissan Skyline R34 [Dark Gray]"],
  ["M03250", "Porsche 911 Turbo"],
  ["M00019", "BMW M4 GT3"],
  ["M00005", "Lamborghini Aventador SVJ"],
  ["M03139", "Koenigsegg One:1"],
  ["M03202", "Hyundai N Vision 74"],
];

function loadEnv() {
  const env = {};
  for (const file of [".env.local", ".env"]) {
    try {
      for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
        if (m) env[m[1]] ??= m[2].replace(/^['"]|['"]$/g, "");
      }
    } catch { /* file may not exist */ }
  }
  return env;
}

const env = loadEnv();
const domain = env.VITE_SHOPIFY_STORE_DOMAIN;
const token = env.VITE_SHOPIFY_STOREFRONT_TOKEN;

if (!domain || !token) {
  console.error("Missing VITE_SHOPIFY_STORE_DOMAIN or VITE_SHOPIFY_STOREFRONT_TOKEN in .env.local");
  process.exit(1);
}

const QUERY = `query Products($first: Int!) {
  products(first: $first) {
    edges { node {
      title
      images(first: 10) { edges { node { url } } }
      variants(first: 25) { edges { node {
        sku
        availableForSale
        price { amount currencyCode }
      } } }
    } }
  }
}`;

const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": token,
  },
  body: JSON.stringify({ query: QUERY, variables: { first: 250 } }),
});

if (!res.ok) {
  console.error(`Shopify request failed: ${res.status} ${res.statusText}`);
  process.exit(1);
}

const json = await res.json();
if (json.errors?.length) {
  console.error("GraphQL errors:", json.errors.map((e) => e.message).join("; "));
  process.exit(1);
}

const bySku = new Map();
for (const { node: p } of json.data.products.edges) {
  const imgs = p.images.edges.length;
  for (const { node: v } of p.variants.edges) {
    if (v.sku) bySku.set(v.sku, { title: p.title, imgs, price: v.price, avail: v.availableForSale });
  }
}

console.log(`Store: ${domain}`);
console.log(`Total products in Shopify: ${json.data.products.edges.length}`);
console.log(`Total variant SKUs in Shopify: ${bySku.size}\n`);

console.log("Products VISIBLE to the Storefront token (this is the channel the site reads):");
for (const { node: p } of json.data.products.edges) {
  const skus = p.variants.edges.map((e) => e.node.sku).filter(Boolean);
  console.log(`  - "${p.title}"  [SKUs: ${skus.join(", ") || "none"}]`);
}
console.log("");

// Optional: `node check-shopify.mjs <SKU>` to inspect every product carrying a SKU.
const inspectSku = process.argv[2];
if (inspectSku) {
  console.log(`Inspecting SKU "${inspectSku}":`);
  const matches = [];
  for (const { node: p } of json.data.products.edges) {
    for (const { node: v } of p.variants.edges) {
      if (v.sku === inspectSku) {
        matches.push({
          title: p.title,
          images: p.images.edges.map((e) => e.node.url),
          price: v.price,
        });
      }
    }
  }
  if (matches.length === 0) {
    console.log("  No product has this SKU.");
  }
  matches.forEach((m, i) => {
    console.log(`\n  Product ${i + 1}: "${m.title}"  price=${m.price.amount} ${m.price.currencyCode}`);
    m.images.forEach((u) => console.log(`      img: ${u}`));
  });
  if (matches.length > 1) {
    console.log(
      `\n  ⚠ ${matches.length} products share SKU "${inspectSku}". The site shows the LAST one: "${matches[matches.length - 1].title}".`,
    );
  }
  process.exit(0);
}

let connected = 0;
const missing = [];
for (const [sku, name] of CATALOG) {
  const v = bySku.get(sku);
  if (v) {
    connected++;
    console.log(
      `  [OK]      ${sku.padEnd(8)} ${name.padEnd(34)} imgs=${v.imgs} price=${v.price.amount} ${v.price.currencyCode} ${v.avail ? "" : "(SOLD OUT)"}`,
    );
  } else {
    missing.push([sku, name]);
  }
}
for (const [sku, name] of missing) {
  console.log(`  [MISSING] ${sku.padEnd(8)} ${name.padEnd(34)} not found in Shopify`);
}

console.log(`\nConnected ${connected}/${CATALOG.length} cars.`);

// Surface any Shopify SKUs that don't match the local catalog (typos etc.)
const catalogSkus = new Set(CATALOG.map(([s]) => s));
const extras = [...bySku.keys()].filter((s) => !catalogSkus.has(s));
if (extras.length) {
  console.log(`\nShopify SKUs not in local catalog (possible typos): ${extras.join(", ")}`);
}
