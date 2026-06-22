import { useState } from "react";
import { Link } from "react-router-dom";
import { useCursorHover } from "../../hooks/useCustomCursor";
import type { Collection } from "../../data/collections";
import { ExplodedReveal } from "./ExplodedReveal";
import { collections } from "../../data/collections";

interface CollectionPanelProps {
  collection: Collection;
  index: number;
}

export function CollectionPanel({ collection, index }: CollectionPanelProps) {
  const [hovered, setHovered] = useState(false);
  const cursor = useCursorHover();
  const isTopLeft = collection.slug === "jdm-icons" || collection.slug === "muscle-legends";

  return (
    <div
      className="group relative flex h-screen w-screen flex-shrink-0 snap-center items-center justify-center overflow-hidden bg-void"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0 opacity-35 md:hidden">
        <img src={collection.anchorImage} alt="" className="h-full w-full object-cover object-center" />
      </div>
      <div className="absolute inset-0 hidden opacity-95 md:block">
        <img
          src={collection.landscapeImage ?? collection.anchorImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="md:hidden">
        <ExplodedReveal image={collection.anchorImage} active={hovered} />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/70 md:hidden" />

      <div
        className={
          isTopLeft
            ? "absolute left-6 top-12 z-10 flex flex-col items-start px-2 text-left md:left-16 md:top-16"
            : collection.slug === "german-engineering"
              ? "relative z-10 flex w-full flex-col items-end px-6 text-right md:px-16"
              : collection.slug === "off-road-beasts"
                ? "relative z-10 flex w-full flex-col items-start px-6 text-left md:px-16"
                : collection.slug === "vintage-classics"
                  ? "absolute left-6 top-[57%] z-10 flex -translate-y-1/2 flex-col items-start px-2 text-left md:left-36"
                  : collection.slug === "supercars-hypercars"
                ? "relative z-10 flex flex-col items-center px-6 text-center -translate-y-[7vw] translate-x-[14vw] md:-translate-y-[5vw] md:translate-x-[18vw]"
                : "relative z-10 flex flex-col items-center px-6 text-center"
        }
      >
        <span className="mb-4 font-display text-sm tracking-[0.4em] text-chrome/60">
          0{index + 1} / 0{collections.length}
        </span>
        {collection.slug === "jdm-icons" ? (
          <h2 className="font-brush uppercase leading-[0.85] transition-colors duration-500">
            <span className="text-jdm-word text-jdm-word--dark block -rotate-2 text-[15vw] md:text-[8vw]">
              Tokyo
            </span>
            <span className="text-jdm-word text-jdm-word--yellow -mt-[2vw] block -rotate-3 text-[17vw] md:-mt-[1.5vw] md:text-[9vw]">
              Nights
            </span>
          </h2>
        ) : collection.slug === "muscle-legends" ? (
          <div className="flex flex-col">
            <svg viewBox="0 0 640 150" className="-ml-1 h-[18vw] w-auto md:h-[9vw]" aria-label="Muscle">
              <defs>
                <filter id="muscle-goo">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 12 -4"
                    result="goo"
                  />
                  <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
              </defs>
              <text
                x="10"
                y="118"
                fontFamily="Anton, sans-serif"
                fontSize="130"
                letterSpacing="-2"
                fill="var(--color-offwhite)"
                style={{ filter: "url(#muscle-goo)" }}
              >
                MUSCLE
              </text>
            </svg>
            <h2 className="font-display uppercase leading-tight transition-colors duration-500">
              <span className="text-muscle-word text-muscle-word--tan ml-[6vw] block text-[12vw] md:ml-[3vw] md:text-[6vw]">
                Legends
              </span>
            </h2>
          </div>
        ) : collection.slug === "german-engineering" ? (
          <div className="flex flex-col items-end">
            <div className="mb-2 flex items-center gap-4">
              <span className="h-px w-12 bg-chrome/40 transition-colors duration-500 group-hover:bg-offwhite md:w-20" />
              <span className="text-stroke-dark font-display text-[8vw] uppercase leading-none md:text-[4vw]">
                Yeah,
              </span>
              <span className="h-px w-12 bg-chrome/40 transition-colors duration-500 group-hover:bg-offwhite md:w-20" />
            </div>
            <h2 className="font-display uppercase leading-none transition-colors duration-500">
              <span className="text-stroke-dark block text-[17vw] md:text-[9vw]">I'm Thinking</span>
              <span className="text-stroke-dark block text-[17vw] md:text-[9vw]">I'm Back</span>
            </h2>
          </div>
        ) : collection.slug === "off-road-beasts" ? (
          <h2 className="font-brush uppercase leading-[0.85] transition-colors duration-500">
            <span className="text-stroke-offroad block text-[13vw] md:text-[7vw]">Off-Road</span>
            <span className="text-stroke-offroad block text-[13vw] md:text-[7vw]">Beasts</span>
          </h2>
        ) : collection.slug === "limited-drops" ? (
          <h2 className="font-future uppercase leading-[0.95] tracking-[0.05em] transition-colors duration-500">
            <span className="text-future-word text-future-word--dark block text-[13vw] md:text-[7vw]">
              Limited
            </span>
            <span className="text-future-word text-future-word--orange block text-[13vw] md:text-[7vw]">
              Drops
            </span>
          </h2>
        ) : (
          <h2
            className={
              collection.slug === "supercars-hypercars"
                ? "text-stroke font-display text-[10vw] uppercase leading-none transition-colors duration-500 md:text-[5.5vw]"
                : collection.slug === "vintage-classics"
                  ? "text-stroke font-display text-[8vw] uppercase leading-none transition-colors duration-500 md:text-[4.5vw]"
                  : "text-stroke font-display text-[13vw] uppercase leading-none transition-colors duration-500 md:text-[7vw]"
            }
          >
            {collection.name}
          </h2>
        )}
        {collection.slug === "muscle-legends" && <div className="mt-4 h-1 w-12 bg-offwhite" />}
        <p className="mt-4 max-w-md font-body text-chrome/70">{collection.tagline}</p>
        <Link
          to={`/collections/${collection.slug}`}
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className={
            collection.slug === "vintage-classics"
              ? "mt-28 rounded-full border border-offwhite/30 px-8 py-3 font-display text-sm uppercase tracking-widest text-offwhite transition-colors hover:border-crimson hover:text-crimson"
              : "mt-8 rounded-full border border-offwhite/30 px-8 py-3 font-display text-sm uppercase tracking-widest text-offwhite transition-colors hover:border-crimson hover:text-crimson"
          }
        >
          View The Build
        </Link>
      </div>
    </div>
  );
}
