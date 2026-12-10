import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CinemaShowreelSection } from "@/components/CinemaShowreelSection";
import { EditorialReelsSection } from "@/components/EditorialReelsSection";
import { SynergySection } from "@/components/SynergySection";
import { DesignGallerySection } from "@/components/DesignGallerySection";
import { SkyProofSection } from "@/components/SkyProofSection";
import { ServicesSection } from "@/components/ServicesSection";
import { FooterContact } from "@/components/FooterContact";
import { VideoModal } from "@/components/VideoModal";
import { DesignLightbox } from "@/components/DesignLightbox";
import { CvNoticeModal } from "@/components/CvNoticeModal";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CinemaShowreelSection />
        <EditorialReelsSection />
        <SynergySection />
        <DesignGallerySection />
        <SkyProofSection />
        <ServicesSection />
      </main>
      <FooterContact />
      <VideoModal />
      <DesignLightbox />
      <CvNoticeModal />
    </>
  );
}
