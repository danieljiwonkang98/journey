import ContactSection from "@/components/ContactSection";
import CraftManifestoSection from "@/components/CraftManifestoSection";
import DotWalkers from "@/components/DotWalkers";
import FooterSection from "@/components/FooterSection";
// import FounderPhotoSection from "@/components/FounderPhotoSection";
import HeroCorner from "@/components/HeroCorner";
import HeroNav from "@/components/HeroNav";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import HeroManifestoSnap from "@/components/HeroManifestoSnap";
import JourneyWordmark from "@/components/JourneyWordmark";
import ManifestoSection from "@/components/ManifestoSection";
import SelectedWorkSection from "@/components/SelectedWorkSection";
// import ServicesScrollSection from "@/components/ServicesScrollSection";
import StudioSection from "@/components/StudioSection";
import WaveBarsTransition from "@/components/WaveBarsTransition";

/** The home page at every screen size. Phone tuning lives in globals.css. */
export default function DesktopHome() {
  return (
    <>
      {/* Fixed background — stays put while content scrolls.
          lvh, not inset-0: the canvas must not resize as a phone’s URL bar
          collapses, or it clears and flashes mid-scroll. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh">
        <DotWalkers pinned />
      </div>

      {/* Always-on chrome — outside overflow sections so it never clips */}
      <HeroNav />

      <HeroManifestoSnap />

      {/* Hero — first viewport.
          No z-index here: a stacking context would flatten the wordmark’s
          mix-blend-mode: exclusion before it can invert against DotWalkers. */}
      <section
        id="hero"
        className="relative h-svh min-h-svh overflow-hidden"
      >
        <JourneyWordmark />
        <HeroCorner />
      </section>

      {/* Manifesto — second viewport, scroll-lit sentences */}
      <ManifestoSection />

      {/* Selected work — solid black, no DotWalkers */}
      <SelectedWorkSection />

      {/* Craft manifesto — split cheetah video + centered copy */}
      <CraftManifestoSection />

      {/* Black → white zipper wave (short transition) */}
      <WaveBarsTransition />

      {/* How we work — white, centered */}
      <HowWeWorkSection />

      {/* Services — scroll-driven category + media swap
      <ServicesScrollSection />
      */}

      {/* Founders — full-page photo
      <FounderPhotoSection />
      */}

      {/* Studio — founders intro */}
      <StudioSection />

      {/* Contact — bright DotWalkers + CTA */}
      <ContactSection />

      {/* Footer — status, links, wordmark */}
      <FooterSection />
    </>
  );
}
