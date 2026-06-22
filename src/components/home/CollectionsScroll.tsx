import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { collections } from "../../data/collections";
import { CollectionPanel } from "./CollectionPanel";

gsap.registerPlugin(ScrollTrigger);

export function CollectionsScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const row = rowRef.current;
    if (!section || !row) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Pinned horizontal scroll-jack only on tablet/desktop. Mobile falls back
      // to a normal swipeable snap-x row (see className below).
      mm.add("(min-width: 768px)", () => {
        const panelCount = collections.length;
        // Translate the row by an exact pixel distance so the LAST panel ends
        // flush with the viewport. Using xPercent here (a percentage of the
        // row's own ~700vw width) over-translated the row far past its last
        // panel, leaving a large empty bg-void (black) gap before Contact.
        const tween = gsap.to(row, {
          x: () => -(row.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: "top top",
            // Spread the full horizontal pan over ~one screen-height per panel
            // so the section doesn't demand excessive scrolling on wide monitors.
            end: () => "+=" + window.innerHeight * (panelCount - 1),
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      ctx.revert();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative w-full overflow-x-auto overflow-y-hidden bg-void no-scrollbar snap-x snap-mandatory md:overflow-hidden md:snap-none"
    >
      <div ref={rowRef} className="flex h-screen w-max flex-nowrap">
        {collections.map((c, i) => (
          <CollectionPanel key={c.slug} collection={c} index={i} />
        ))}
      </div>
    </section>
  );
}
