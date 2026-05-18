import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MoodStrip from "@/components/MoodStrip";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import WhySection from "@/components/WhySection";
import CommunitySection from "@/components/CommunitySection";
import TestimonialSection from "@/components/TestimonialSection";
import CtaSection from "@/components/CtaSection";
import VisitSection from "@/components/VisitSection";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main className="pb-16 md:pb-0">
        <HeroSection />
        <MoodStrip />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <WhySection />
        <CommunitySection />
        <TestimonialSection />
        <CtaSection />
        <VisitSection />
      </main>
      <Footer />
      <MobileBottomBar />
    </>
  );
}
