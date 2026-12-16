import { About } from "@/components/About";
import { Clubs } from "@/components/Clubs";
import { Contacts } from "@/components/Contacts";
import { Documents } from "@/components/Documents";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Gallery } from "@/components/Gallery";
import { Groups } from "@/components/Groups";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ParentsSection } from "@/components/ParentsSection";
import gallery from "@/data/gallery.generated.json";
import type { GalleryItem } from "@/lib/gallery";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Groups />
        <Clubs />
        <Gallery items={gallery as GalleryItem[]} />
        <ParentsSection />
        <Documents />
        <Contacts />
      </main>
      <FloatingWhatsApp />
    </>
  );
}
