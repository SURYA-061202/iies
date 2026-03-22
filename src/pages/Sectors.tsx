import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectorsSection from "@/components/SectorsSection";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";
import waterImg from "@/assets/project-water.jpg";

const detailedSectors = [
  {
    id: "buildings",
    title: "BUILDINGS",
    description: "Delivering end-to-end full lifecycle Information Management for complex commercial, residential, and public building assets.",
    scopes: [
      "ISO 19650 compliant EIR and BEP formulation.",
      "LOD 300 to LOD 500 Architectural, Structural, and MEP modelling.",
      "Multi-disciplinary clash detection and resolution workshops.",
      "COBie data authoring and validation for FM handover.",
      "4D construction sequencing and 5D cost integration."
    ],
    img: buildingsImg
  },
  {
    id: "transport",
    title: "TRANSPORT",
    description: "Managing vast geospatial data and complex federated models for highways, rail networks, bridges, and tunnels.",
    scopes: [
      "Federated model management across multiple massive-scale contracts.",
      "Alignment and coordinate systems standardization.",
      "Digital Twin development for operational readiness.",
      "Asset Information Model (AIM) delivery.",
      "Automated clash analytics across linear infrastructure."
    ],
    img: transportImg
  },
  {
    id: "energy",
    title: "ENERGY",
    description: "Providing precision digital engineering for power generation, transmission hubs, and renewable energy infrastructure.",
    scopes: [
      "High-precision 3D modelling of complex M&E systems.",
      "As-built modelling from point cloud (Scan-to-BIM).",
      "4D simulation for critical outage and turnaround planning.",
      "Integration of SCADA data with spatial models.",
      "Asset tagging and metadata standardization."
    ],
    img: energyImg
  },
  {
    id: "water",
    title: "WATER",
    description: "Specialized information management for treatment works, deep supply networks, and critical flood defence systems.",
    scopes: [
      "Process engineering equipment modelling.",
      "Digital delivery of standard mechanical and electrical details.",
      "Underground utilities coordination and clash avoidance.",
      "Information delivery planning (IDP) management.",
      "Operations and Maintenance (O&M) digital handover."
    ],
    img: waterImg
  }
];

const Sectors = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-32">
      <Header />
      
      {/* Overview Grid */}
      <SectorsSection />
      
      {/* Detailed Scope Section */}
      <section className="py-24 md:py-36 bg-secondary/5 border-t border-border/10">
        <div className="container-wide">
          
          <div className="mb-24 flex items-center gap-4">
            <span className="w-16 h-[2px] bg-accent" />
            <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-accent">Detailed Sector Scopes</h2>
          </div>

          <div className="space-y-32">
            {detailedSectors.map((sector, idx) => (
              <motion.div 
                key={sector.id}
                id={sector.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col lg:flex-row gap-16 lg:gap-24 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2 relative aspect-[4/3] group overflow-hidden">
                  <div className="absolute inset-0 bg-border/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img 
                    src={sector.img} 
                    alt={`${sector.title} scope`} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1.5s] ease-out"
                  />
                  {/* Technical Overlay */}
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="px-4 py-2 bg-background/90 backdrop-blur-sm border border-border/50 text-[10px] font-black uppercase tracking-widest text-foreground">
                      REF_ID: {1000 + idx * 100}
                    </span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                  <h3 className="font-heading text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8 text-foreground/90">
                    {sector.title}
                  </h3>
                  <p className="text-xl md:text-2xl font-medium tracking-tight text-muted-foreground/80 mb-12 max-w-xl leading-relaxed">
                    {sector.description}
                  </p>
                  
                  <div className="mt-12">
                    <h4 className="text-[12px] font-black uppercase tracking-[0.4em] text-accent mb-8">
                      Information Management Scope
                    </h4>
                    <ul className="space-y-6">
                      {sector.scopes.map((scope, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="flex items-start gap-5 group"
                        >
                          <div className="shrink-0 w-8 h-8 rounded-full border border-border/50 flex items-center justify-center bg-background group-hover:border-accent group-hover:bg-accent/5 transition-colors">
                            <Check className="w-3.5 h-3.5 text-accent/60 group-hover:text-accent transition-colors" strokeWidth={3} />
                          </div>
                          <span className="text-sm md:text-base font-medium tracking-tight text-muted-foreground leading-relaxed pt-1.5">
                            {scope}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sectors;

