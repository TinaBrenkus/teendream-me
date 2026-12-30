import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import LongFormSection from "@/components/LongFormSection";
import ProcessSection from "@/components/ProcessSection";
import WritingSection from "@/components/WritingSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Navigation />
      <main>
        <HeroSection />
        <FeaturedWorkSection />
        <LongFormSection />
        <WritingSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
