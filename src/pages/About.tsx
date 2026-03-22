import Header from "@/components/Header";
import AboutSection from "@/components/AboutSection";
import StatsBar from "@/components/StatsBar";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-32 text-foreground">
      <Header />
      <AboutSection />
      <div className="pb-24 lg:pb-32">
        <StatsBar />
      </div>
      <Footer />
    </div>
  );
};

export default About;
