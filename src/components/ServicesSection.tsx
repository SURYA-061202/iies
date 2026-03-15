import { motion } from "framer-motion";
import { ArrowRight, Box, Layers } from "lucide-react";

const lodStages = [
  {
    stage: "Stage 1",
    riba: "Preparation & Briefing",
    lod: "LOD 100",
    desc: "Conceptual massing models showing area, height, volume and orientation. Used for feasibility studies and optioneering.",
    deliverables: ["Mass models", "Site context", "Spatial layouts"],
  },
  {
    stage: "Stage 2",
    riba: "Concept Design",
    lod: "LOD 200",
    desc: "Generic models with approximate geometry, quantities and spatial relationships. Systems and assemblies modelled with indicative sizing.",
    deliverables: ["Schematic models", "Spatial coordination", "Design options"],
  },
  {
    stage: "Stage 3",
    riba: "Spatial Coordination",
    lod: "LOD 300",
    desc: "Accurate geometry with specific systems, quantities and dimensions. Models suitable for clash detection and design coordination.",
    deliverables: ["Coordinated models", "Clash reports", "Design freeze"],
  },
  {
    stage: "Stage 4",
    riba: "Technical Design",
    lod: "LOD 350–400",
    desc: "Detailed models with connections, supports, bracketry and fabrication-level geometry. Construction-ready information for subcontractors.",
    deliverables: ["Construction models", "Fabrication data", "4D sequences"],
  },
  {
    stage: "Stage 5",
    riba: "Manufacturing & Construction",
    lod: "LOD 400–500",
    desc: "As-built models reflecting actual field conditions. Verified geometry, installed equipment data and maintenance parameters for asset handover.",
    deliverables: ["As-built models", "COBie data", "O&M information"],
  },
];

const supportingServices = [
  {
    num: "01",
    title: "BIM Management & Coordination",
    desc: "EIR review, BEP development, multi-discipline coordination and federated model delivery to ISO 19650.",
  },
  {
    num: "02",
    title: "Clash Detection & Resolution",
    desc: "Systematic spatial coordination using Navisworks and BIM Collab — resolving clashes before they reach site.",
  },
  {
    num: "03",
    title: "4D & 5D BIM",
    desc: "Programme-linked visual sequencing and quantity-based cost intelligence integrated into 3D models.",
  },
  {
    num: "04",
    title: "COBie & Data Delivery",
    desc: "Structured data drops in COBie format to BS 1192 and ISO 19650, validated and FM-ready.",
  },
  {
    num: "05",
    title: "CDE Setup & Management",
    desc: "Common Data Environment configuration on ACC, Asite, Viewpoint and SharePoint with full workflow governance.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-36">
      <div className="container-wide">
        {/* Section header */}
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-[13px] font-medium tracking-widest uppercase">Our Services</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-foreground leading-[1.1] text-balance">
              3D Modelling at the core of everything we deliver
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-md lg:ml-auto">
              Our primary service is producing accurate, LOD-compliant 3D BIM models across all
              RIBA stages — from conceptual massing to as-built asset handover.
            </p>
          </div>
        </motion.div>

        {/* Hero service — 3D Modelling */}
        <motion.div
          className="bg-card border border-border p-8 md:p-12 lg:p-16 mb-6 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full -mr-32 -mt-32" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
            <div className="lg:col-span-5 relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Box className="w-5 h-5 text-accent" strokeWidth={2} />
                <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase">Core Capability</span>
              </div>
              <h3 className="font-heading text-4xl md:text-5xl font-bold leading-[1] mb-6 tracking-tighter">
                Integrated <br /> 3D Ecosystems
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed mb-10 font-medium">
                We deliver high-fidelity Revit, Civil 3D, and Tekla environments
                optimized for multi-discipline coordination. Our models are engineered
                to be the single source of truth for the entire project lifecycle.
              </p>
              <div className="flex flex-wrap gap-2 mb-10">
                {["Revit", "Civil 3D", "Navisworks", "Tekla", "Dynamo", "Solibri"].map((tool) => (
                  <span key={tool} className="px-3 py-1 bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-wider border border-border/50">
                    {tool}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold text-[11px] uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-all duration-500 shadow-xl shadow-primary/10"
              >
                Request Technical Brief
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* LOD stages */}
            <div className="lg:col-span-7 relative z-10 lg:pl-10 lg:border-l border-border/50">
              <div className="flex items-center gap-2 mb-8">
                <Layers className="w-4 h-4 text-accent" strokeWidth={2} />
                <span className="text-muted-foreground text-[10px] font-bold tracking-[0.15em] uppercase">LOD Specification Matrix</span>
              </div>
              <div className="space-y-4">
                {lodStages.map((stage, i) => (
                  <motion.div
                    key={stage.stage}
                    className="p-5 bg-secondary/30 border border-border/40 hover:border-accent/40 shadow-sm transition-all duration-300 relative overflow-hidden group/item"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-2xl group-hover/item:bg-[hsl(var(--accent-cyan))/0.1] transition-colors duration-500" />
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-accent text-xs font-black tracking-widest uppercase">{stage.lod}</span>
                          <span className="h-[1px] w-4 bg-border" />
                          <span className="text-foreground text-[13px] font-bold uppercase tracking-tight">{stage.riba}</span>
                        </div>
                        <p className="text-muted-foreground text-xs leading-relaxed max-w-sm">
                          {stage.desc}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 md:justify-end max-w-[180px]">
                        {stage.deliverables.slice(0, 2).map((d) => (
                          <span key={d} className="px-2 py-0.5 bg-background border border-border/50 text-[9px] font-bold text-muted-foreground group-hover/item:text-accent group-hover/item:border-accent/40 transition-colors duration-500 uppercase tracking-tighter">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Supporting services */}
        <motion.div
          className="mt-16 md:mt-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-[2px] bg-border" />
            <span className="text-muted-foreground text-[13px] font-medium tracking-widest uppercase">Supporting Services</span>
          </div>

          <div className="border-t border-border">
            {supportingServices.map((service, i) => (
              <motion.a
                key={service.num}
                href="#contact"
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 md:py-8 border-b border-border items-start cursor-pointer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <span className="md:col-span-1 text-muted-foreground/30 text-sm font-heading font-medium">
                  {service.num}
                </span>
                <h3 className="md:col-span-4 font-heading text-lg md:text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="md:col-span-5 text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
                <div className="md:col-span-2 flex items-center justify-end">
                  <ArrowRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
