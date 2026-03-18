import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ServicesSection from "@/components/ServicesSection";
import ApproachSection from "@/components/ApproachSection";
import SectorsSection from "@/components/SectorsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-black text-white dark selection:bg-white selection:text-black">
      <Header />
      <HeroSection />
      <div className="h-px bg-white/30 w-full" />
      <StatsBar isHome />
      <div className="h-px bg-white/30 w-full" />
      <ServicesSection isHome />
      <div className="h-px bg-white/30 w-full" />
      <ApproachSection isHome />
      <div className="h-px bg-white/30 w-full" />
      <SectorsSection isHome />
      <div className="h-px bg-white/30 w-full" />
      <ProjectsSection isHome />
      <div className="h-px bg-white/30 w-full" />
      <AboutSection isHome />
      <div className="h-px bg-white/30 w-full" />
      <ContactSection isHome />
      <div className="h-px bg-white/30 w-full" />
      <Footer />
    </div>
  );
};

export default Index;
