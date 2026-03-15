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
          className="bg-foreground text-primary-foreground p-8 md:p-12 lg:p-16 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <Box className="w-5 h-5 text-accent" strokeWidth={1.5} />
                <span className="text-accent text-[11px] font-bold tracking-widest uppercase">Core Service</span>
              </div>
              <h3 className="font-heading text-3xl md:text-4xl font-bold leading-[1.1] mb-5">
                3D BIM Modelling & Digital Twins
              </h3>
              <p className="text-primary-foreground/60 text-base leading-relaxed mb-8">
                We produce LOD-compliant 3D models in Revit, Civil 3D, Navisworks and Tekla — 
                with embedded data structured for every RIBA work stage. Our models aren't just 
                geometry; they're living information assets that drive coordination, cost planning 
                and operational decision-making.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Revit", "Civil 3D", "Navisworks", "Tekla", "ArchiCAD", "Dynamo"].map((tool) => (
                  <span key={tool} className="px-3 py-1.5 border border-primary-foreground/15 text-primary-foreground/50 text-[11px] font-medium">
                    {tool}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground font-semibold text-sm hover:bg-background hover:text-foreground transition-all duration-300 group"
              >
                Discuss Your Model Requirements
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* LOD stages */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-6">
                <Layers className="w-4 h-4 text-accent" strokeWidth={1.5} />
                <span className="text-primary-foreground/50 text-[11px] font-bold tracking-widest uppercase">Level of Development by RIBA Stage</span>
              </div>
              <div className="space-y-0 border-t border-primary-foreground/10">
                {lodStages.map((stage, i) => (
                  <motion.div
                    key={stage.stage}
                    className="group py-5 border-b border-primary-foreground/10 cursor-default"
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <div className="grid grid-cols-12 gap-3 items-start">
                      <div className="col-span-3 md:col-span-2">
                        <span className="text-accent text-xs font-bold">{stage.lod}</span>
                        <p className="text-primary-foreground/30 text-[10px] mt-0.5">{stage.stage}</p>
                      </div>
                      <div className="col-span-9 md:col-span-10">
                        <p className="text-primary-foreground/80 text-sm font-medium mb-1">
                          {stage.riba}
                        </p>
                        <p className="text-primary-foreground/40 text-xs leading-relaxed mb-2">
                          {stage.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {stage.deliverables.map((d) => (
                            <span key={d} className="text-[10px] text-accent/70 font-medium">
                              {d}{stage.deliverables.indexOf(d) < stage.deliverables.length - 1 ? " ·" : ""}
                            </span>
                          ))}
                        </div>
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
