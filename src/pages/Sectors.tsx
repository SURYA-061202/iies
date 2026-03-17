import Header from "@/components/Header";
import SectorsSection from "@/components/SectorsSection";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Sectors = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />
      <SectorsSection />
      <Footer />
    </div>
  );
};

export default Sectors;
