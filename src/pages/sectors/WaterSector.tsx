import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import waterImg from "@/assets/project-water.jpg";

const WaterSector = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scopeCategories = [
    {
      title: "Information Management",
      items: [
        "Information Delivery Planning (IDP) and standardisation across AMP frameworks.",
        "ISO 19650 compliant CDE administration and federated workflows.",
        "Supplier engagement and BIM capability assessments.",
        "Asset data structuring for telemetry, SCADA, and operational handover.",
        "Strict adherence to water industry specific classification systems (e.g., Uniclass)."
      ]
    },
    {
      title: "BIM Modelling",
      items: [
        "Process engineering and complex mechanical equipment modelling.",
        "Deep infrastructure modelling including shafts, pumping stations, and reservoirs.",
        "Digital delivery of standard mechanical and electrical details.",
        "Underground utilities layout and routing modelling.",
        "Terrain and topographical modelling for flood defence profiling."
      ]
    },
    {
      title: "Digital Engineering",
      items: [
        "Underground utilities coordination and clash avoidance.",
        "Parametric modelling for repetitive treatment work assets.",
        "4D sequencing for complex, multi-phased treatment plant upgrades.",
        "Hydraulic volume and capacity spatial analytics.",
        "Asset tagging hierarchy formulation and Digital Twin baseline creation."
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
              WATER
            </h1>
            <p className="text-xl md:text-2xl font-medium tracking-tight text-muted-foreground/80 leading-relaxed max-w-2xl">
              Specialized information management and Digital Engineering for treatment works, deep supply networks, and critical flood defence systems.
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
              src={waterImg} 
              alt="Water sector infrastructure" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1.5s] ease-out"
            />
            <div className="absolute bottom-8 left-8 z-20">
               <span className="px-6 py-3 bg-background/90 backdrop-blur-sm border border-border/50 text-[11px] font-black uppercase tracking-[0.3em] text-foreground shadow-2xl">
                  SYS_REF: WTR-9004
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
                Our approach to Water infrastructure mitigates risk through exact underground utility coordination, rigorous process engineering modelling, and robust AMP framework IDP standards.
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

export default WaterSector;
