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
    <div className="min-h-screen bg-background pt-20">
      <Header />
      <AboutSection />
      <div className="py-12 md:py-20">
        <StatsBar />
      </div>
      <Footer />
    </div>
  );
};

export default About;
