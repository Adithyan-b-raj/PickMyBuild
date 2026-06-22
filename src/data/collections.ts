import posterM03231 from "../assets/posters/M03231.png";
import posterM03040E from "../assets/posters/M03040E.png";
import posterM03250 from "../assets/posters/M03250.png";
import posterM00005 from "../assets/posters/M00005.png";
import posterM03183 from "../assets/posters/M03183.png";
import posterM03202 from "../assets/posters/M03202.png";
import fallbackM03068 from "../assets/products-4x/M03068.png";

import landscapeMazdaRx7FdV2 from "../assets/landscape/mazda-rx7-fd-v2.png";
import landscapeDodgeChallenger from "../assets/landscape/dodge-challenger.png";
import landscapePorsche911Turbo from "../assets/landscape/porsche-911-turbo.png";
import landscapeLamborghiniAventadorSvj from "../assets/landscape/lamborghini-aventador-svj.png";
import landscapeToyotaFjCruiser from "../assets/landscape/toyota-fj-cruiser.png";
import landscapeHyundaiNVision74 from "../assets/landscape/hyundai-n-vision-74.png";
import landscapeMitsubishiLancerEvo3 from "../assets/landscape/mitsubishi-lancer-evo-3.png";

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  anchorImage: string;
  landscapeImage?: string;
  productItemCodes: string[];
}

export const collections: Collection[] = [
  {
    slug: "jdm-icons",
    name: "JDM Icons",
    tagline: "Tokyo nights, tuner legends, twin-turbo dreams.",
    anchorImage: posterM03231,
    landscapeImage: landscapeMazdaRx7FdV2,
    productItemCodes: ["M03231", "M03262"],
  },
  {
    slug: "muscle-legends",
    name: "Muscle Legends",
    tagline: "American V8 attitude, brick by brick.",
    anchorImage: posterM03040E,
    landscapeImage: landscapeDodgeChallenger,
    productItemCodes: ["M03040E"],
  },
  {
    slug: "german-engineering",
    name: "German Engineering",
    tagline: "Precision, performance, and pure autobahn pedigree.",
    anchorImage: posterM03250,
    landscapeImage: landscapePorsche911Turbo,
    productItemCodes: ["M00019", "M03116", "M03131", "M03250"],
  },
  {
    slug: "supercars-hypercars",
    name: "Supercars & Hypercars",
    tagline: "Wealth is a mindset. This is the build.",
    anchorImage: posterM00005,
    landscapeImage: landscapeLamborghiniAventadorSvj,
    productItemCodes: ["M00005", "M03139"],
  },
  {
    slug: "off-road-beasts",
    name: "Off-Road Beasts",
    tagline: "Built for the legend. Built for the terrain.",
    anchorImage: posterM03183,
    landscapeImage: landscapeToyotaFjCruiser,
    productItemCodes: ["M03183"],
  },
  {
    slug: "vintage-classics",
    name: "Vintage / Classics",
    tagline: "Homologation heroes from the golden era of rally.",
    anchorImage: fallbackM03068,
    landscapeImage: landscapeMitsubishiLancerEvo3,
    productItemCodes: ["M03068"],
  },
  {
    slug: "limited-drops",
    name: "Limited Drops",
    tagline: "The future quietly approaches. Get it before it's gone.",
    anchorImage: posterM03202,
    landscapeImage: landscapeHyundaiNVision74,
    productItemCodes: ["M03202"],
  },
];

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
