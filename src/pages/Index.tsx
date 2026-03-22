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
    <div className="dark min-h-screen bg-background text-foreground selection:bg-accent/30">
      <Header />
      <HeroSection />
      <StatsBar isHome />
      <ServicesSection isHome />
      <ApproachSection isHome />
      <SectorsSection isHome />
      <ProjectsSection isHome />
      <AboutSection isHome />
      <ContactSection isHome />
      <Footer />
    </div>
  );
};

export default Index;
