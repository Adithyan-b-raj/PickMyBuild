import { Hero } from "../components/home/Hero";
import { CollectionsScroll } from "../components/home/CollectionsScroll";
import { ContactSection } from "../components/home/ContactSection";

export function HomePage() {
  return (
    <>
      <Hero />
      <CollectionsScroll />
      <ContactSection />
    </>
  );
}
