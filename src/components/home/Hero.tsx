import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { HeroPosterCrossfade } from "./HeroPosterCrossfade";
import { SpotlightWords } from "./SpotlightWords";
import { MagneticButton } from "../shared/MagneticButton";
import { useLenis } from "../../hooks/useLenis";

const HEADLINE = "EVERY BUILD HAS A STORY";

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const chars = headlineRef.current?.querySelectorAll<HTMLSpanElement>(".hero-char");
    if (!chars || chars.length === 0) return;

    const tween = gsap.fromTo(
      chars,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power4.out", stagger: 0.03, delay: 0.3 },
    );

    return () => {
      tween.kill();
    };
  }, []);

  function scrollToCollections() {
    const el = document.getElementById("collections");
    if (el) lenis?.scrollTo(el);
  }

  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
      <HeroPosterCrossfade />
      <SpotlightWords />

      <div className="relative z-20 px-6 text-center">
        <p className="mb-4 font-display text-xs uppercase tracking-[0.3em] text-crimson md:hidden">
          1:64 Brick Car Kits — Prebook India
        </p>
        <h1
          ref={headlineRef}
          className="font-display text-[13vw] leading-[0.95] uppercase text-offwhite md:hidden"
        >
          {HEADLINE.split("").map((char, i) => (
            <span key={i} className="hero-char inline-block">
              {char === " " ? " " : char}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-body text-sm text-chrome/70 md:hidden">
          Premium brick-built supercars, JDM legends &amp; off-road icons. Prebook your favorite
          build — once a model hits 10 prebooks, we import it in bulk and ship it to you at the
          best possible price.
        </p>
      </div>

      <MagneticButton
        onClick={scrollToCollections}
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-offwhite/30 bg-void/40 px-8 py-4 font-display text-sm uppercase tracking-widest text-offwhite backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson"
      >
        Explore The Builds
        <ArrowDown size={16} />
      </MagneticButton>
    </section>
  );
}
