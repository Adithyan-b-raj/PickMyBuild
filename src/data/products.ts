// Product images (transparent renders, used on cards / MOQ tracker)
import imgM00005 from "../assets/products/M00005.png";
import imgM00019 from "../assets/products/M00019.png";
import imgM03040E from "../assets/products/M03040E.png";
import imgM03068 from "../assets/products/M03068.png";
import imgM03116 from "../assets/products/M03116.png";
import imgM03131 from "../assets/products/M03131.png";
import imgM03139 from "../assets/products/M03139.png";
import imgM03183 from "../assets/products/M03183.png";
import imgM03202 from "../assets/products/M03202.png";
import imgM03231 from "../assets/products/M03231.png";
import imgM03250 from "../assets/products/M03250.png";
import heroM03250 from "../assets/png/M03250_Porsche_911_Turbo-removebg-preview_8x.png";
// Background-removed hero renders for the remaining 11 models (png_4x), shown above the fold on the detail page
import heroM00005 from "../assets/png_4x/M00005_Lamborghini_Aventador_SVJ-removebg-preview.png";
import heroM00019 from "../assets/png_4x/M00019_BMW_M4_GT3-removebg-preview.png";
import heroM03040E from "../assets/png_4x/M03040E_Dodge_Challenger__Black_-removebg-preview (1).png";
import heroM03068 from "../assets/png_4x/M03068_Mitsubishi_Lancer_Evolution_III-removebg-preview.png";
import heroM03116 from "../assets/png_4x/M03116_BMW_M1-removebg-preview.png";
import heroM03131 from "../assets/png_4x/M03131_Audi_R8_GT3-removebg-preview.png";
import heroM03139 from "../assets/png_4x/M03139_Koenigsegg_One_1-removebg-preview.png";
import heroM03183 from "../assets/png_4x/M03183_Toyota_FJ_Cruiser-removebg-preview.png";
import heroM03202 from "../assets/png_4x/M03202_Hyundai_N_Vision_74-removebg-preview.png";
import heroM03231 from "../assets/png_4x/M03231_Mazda_RX-7_FD_Version_2-removebg-preview.png";
import heroM03262 from "../assets/png_4x/M03262_Nissan_Skyline_R34__Dark_Gray_-removebg-preview (1).png";
import imgM03262 from "../assets/products/M03262.png";

// Cinematic poster renders (only 8 of 12 models have these)
import posterM00005 from "../assets/posters/M00005.png";
import posterM00019 from "../assets/posters/M00019.png";
import posterM03040E from "../assets/posters/M03040E.png";
import posterM03183 from "../assets/posters/M03183.png";
import posterM03202 from "../assets/posters/M03202.png";
import posterM03231 from "../assets/posters/M03231.png";
import posterM03250 from "../assets/posters/M03250.png";
import posterM03262 from "../assets/posters/M03262.png";

export interface Product {
  item: string;
  name: string;
  price: number;
  image: string;
  posterImage?: string;
  /** TODO: replace with live count from the Google Sheet (Summary tab) once the prebook form is wired up */
  mockBookedCount: number;
  // --- Live Shopify data (overlaid at runtime by useShopifyProducts, matched by `item` === variant SKU) ---
  /** Shopify variant GID, used to start checkout. Absent until Shopify data loads / matches. */
  variantId?: string;
  /** Live price from Shopify (may differ from the static `price`). */
  livePrice?: number;
  /** Whether the Shopify variant is purchasable right now. */
  availableForSale?: boolean;
  /** Primary Shopify CDN image URL (overrides local `image` when present). */
  shopifyImageUrl?: string;
  /** All Shopify CDN image URLs for the product gallery. */
  shopifyImages?: string[];
  /** Large background-removed hero render shown above the fold on the detail page. When present, the regular gallery images move into a "More Images" section. */
  heroImage?: string;
}

export const MOQ = 10;

export const products: Product[] = [
  {
    item: "M03231",
    name: "Mazda RX-7 FD Version 2",
    price: 1250,
    image: imgM03231,
    posterImage: posterM03231,
    heroImage: heroM03231,
    mockBookedCount: 7,
  },
  {
    item: "M03183",
    name: "Toyota FJ Cruiser",
    price: 1800,
    image: imgM03183,
    posterImage: posterM03183,
    heroImage: heroM03183,
    mockBookedCount: 4,
  },
  {
    item: "M03116",
    name: "BMW M1",
    price: 1400,
    image: imgM03116,
    heroImage: heroM03116,
    mockBookedCount: 2,
  },
  {
    item: "M03068",
    name: "Mitsubishi Lancer Evolution III",
    price: 1300,
    image: imgM03068,
    heroImage: heroM03068,
    mockBookedCount: 9,
  },
  {
    item: "M03131",
    name: "Audi R8 GT3",
    price: 1450,
    image: imgM03131,
    heroImage: heroM03131,
    mockBookedCount: 5,
  },
  {
    item: "M03040E",
    name: "Dodge Challenger [Black]",
    price: 1450,
    image: imgM03040E,
    posterImage: posterM03040E,
    heroImage: heroM03040E,
    mockBookedCount: 10,
  },
  {
    item: "M03262",
    name: "Nissan Skyline R34 [Dark Gray]",
    price: 1350,
    image: imgM03262,
    posterImage: posterM03262,
    heroImage: heroM03262,
    mockBookedCount: 6,
  },
  {
    item: "M03250",
    name: "Porsche 911 Turbo",
    price: 1300,
    image: imgM03250,
    posterImage: posterM03250,
    heroImage: heroM03250,
    mockBookedCount: 8,
  },
  {
    item: "M00019",
    name: "BMW M4 GT3",
    price: 1450,
    image: imgM00019,
    posterImage: posterM00019,
    heroImage: heroM00019,
    mockBookedCount: 3,
  },
  {
    item: "M00005",
    name: "Lamborghini Aventador SVJ",
    price: 1800,
    image: imgM00005,
    posterImage: posterM00005,
    heroImage: heroM00005,
    mockBookedCount: 10,
  },
  {
    item: "M03139",
    name: "Koenigsegg One:1",
    price: 1350,
    image: imgM03139,
    heroImage: heroM03139,
    mockBookedCount: 1,
  },
  {
    item: "M03202",
    name: "Hyundai N Vision 74",
    price: 1900,
    image: imgM03202,
    posterImage: posterM03202,
    heroImage: heroM03202,
    mockBookedCount: 5,
  },
];

export function getProduct(item: string): Product | undefined {
  return products.find((p) => p.item === item);
}
