import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import buildingsImg from "@/assets/project-buildings.jpg";

const BuildingsSector = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scopeCategories = [
    {
      title: "Information Management",
      items: [
        "ISO 19650 compliant EIR and BEP formulation.",
        "CDE setup, administration, and workflow configuration.",
        "Information Delivery Planning (IDP) and tracking.",
        "COBie data authoring and validation for FM handover.",
        "O&M digital handover integration."
      ]
    },
    {
      title: "BIM Modelling",
      items: [
        "LOD 300 to LOD 500 Architectural modelling.",
        "Complex Structural steel and concrete reinforcement modelling.",
        "High-fidelity MEP systems modelling and spatial coordination.",
        "Scan-to-BIM: As-built modelling from point cloud surveys.",
        "Parametric family creation and library management."
      ]
    },
    {
      title: "Digital Engineering",
      items: [
        "Multi-disciplinary clash detection and resolution workshops.",
        "4D construction sequencing and logistics simulation.",
        "5D cost integration and quantity take-off (QTO).",
        "Asset tagging, metadata mapping, and standardisation.",
        "Digital Twin readiness assessment and development."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-32">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 md:py-32 relative overflow-hidden bg-background">
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-16 h-[2px] bg-accent" />
              <span className="text-[11px] font-black uppercase tracking-[0.5em] text-accent">Sector Profile</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 md:mb-8 leading-[0.9] text-foreground break-words">
              BUILDINGS
            </h1>
            <p className="text-xl md:text-2xl font-medium tracking-tight text-muted-foreground/80 leading-relaxed max-w-2xl">
              Delivering end-to-end full lifecycle Information Management for complex commercial, residential, and public building assets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hero Image / Technical Overview */}
      <section className="pb-24">
        <div className="container-wide">
          <div className="relative aspect-[21/9] w-full group overflow-hidden bg-secondary/5">
            <div className="absolute inset-0 bg-border/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src={buildingsImg} 
              alt="Buildings sector projects" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1.5s] ease-out"
            />
            <div className="absolute bottom-8 left-8 z-20">
               <span className="px-6 py-3 bg-background/90 backdrop-blur-sm border border-border/50 text-[11px] font-black uppercase tracking-[0.3em] text-foreground shadow-2xl">
                  SYS_REF: BLD-9001
               </span>
            </div>
          </div>
        </div>
      </section>

      {/* Scope Breakdown */}
      <section className="py-16 md:py-24 bg-secondary/5 border-t border-border/10">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
            
            <div className="col-span-1 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-border/40 pb-16 lg:pb-0 lg:pr-16">
              <h2 className="font-heading text-3xl md:text-4xl font-black uppercase tracking-tighter mb-6 text-foreground/90 leading-none">
                Scope of Delivery
              </h2>
              <p className="text-lg font-medium tracking-tight text-muted-foreground/80 leading-relaxed">
                Our approach to the Buildings sector is built on executing precision Digital Engineering, rigorous Information Management protocols, and federation across diverse stakeholder models.
              </p>
            </div>

            <div className="col-span-1 lg:col-span-2">
              <div className="space-y-20">
                {scopeCategories.map((category, idx) => (
                  <motion.div 
                    key={category.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                  >
                    <h3 className="text-sm font-black uppercase tracking-[0.4em] text-accent mb-12 border-b border-border/20 pb-4 inline-block">
                      {category.title}
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                      {category.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-5 group">
                          <div className="shrink-0 w-8 h-8 rounded-full border border-border/50 flex items-center justify-center bg-background group-hover:border-accent group-hover:bg-accent/5 transition-colors">
                            <Check className="w-3.5 h-3.5 text-accent/60 group-hover:text-accent transition-colors" strokeWidth={3} />
                          </div>
                          <span className="text-[15px] font-medium tracking-tight text-muted-foreground leading-relaxed pt-1.5 group-hover:text-foreground transition-colors">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BuildingsSector;
