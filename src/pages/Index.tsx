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
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <div className="h-px bg-border w-full" />
      <StatsBar isHome />
      <div className="h-px bg-border w-full" />
      <ServicesSection isHome />
      <div className="h-px bg-border w-full" />
      <ApproachSection isHome />
      <div className="h-px bg-border w-full" />
      <SectorsSection isHome />
      <div className="h-px bg-border w-full" />
      <ProjectsSection isHome />
      <div className="h-px bg-border w-full" />
      <AboutSection isHome />
      <div className="h-px bg-border w-full" />
      <ContactSection isHome />
      <div className="h-px bg-border w-full" />
      <Footer />
    </div>
  );
};

export default Index;
