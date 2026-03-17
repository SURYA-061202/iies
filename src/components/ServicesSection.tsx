import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Box, Layers, Building2, Zap, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

// Import images from assets
import structuralImg from "../assets/expertise/structural.png";
import mepImg from "../assets/expertise/mep.png";
import architecturalImg from "../assets/expertise/architectural.png";

const disciplines = [
  {
    id: "structural",
    icon: Building2,
    image: structuralImg,
    label: "Structural Modelling",
    tagline: "Load-bearing precision from foundation to roof.",
    // ... rest of structural data same
    description:
      "We model complete structural systems — concrete frames, steel connections, post-tensioned slabs, foundations and retaining walls — with geometry accurate enough for fabrication and clash-free coordination.",
    capabilities: [
      "Reinforced concrete frames & slabs",
      "Structural steelwork with connections",
      "Foundation systems & piling layouts",
      "Precast element detailing",
      "Rebar modelling & scheduling",
      "Structural analysis integration",
    ],
    tools: ["Revit Structure", "Tekla Structures", "ETABS", "Robot Structural"],
    lodStages: [
      { lod: "LOD 100", phase: "Feasibility", desc: "Massing volumes showing structural grid, floor-to-floor heights and overall building envelope for early-stage feasibility." },
      { lod: "LOD 200", phase: "Scheme Design", desc: "Generic structural elements — beams, columns, slabs — with approximate sizes and spatial relationships for design development." },
      { lod: "LOD 300", phase: "Detailed Design", desc: "Accurate member sizes, connection types, material grades and reinforcement layouts suitable for coordination and clash detection." },
      { lod: "LOD 350", phase: "Construction", desc: "Fully detailed connections, embed plates, bracketry, pour sequences and construction joints for fabrication-level output." },
      { lod: "LOD 400–500", phase: "As-Built", desc: "Verified as-built geometry with installed reinforcement, actual steel connections and structural monitoring data for asset handover." },
    ],
  },
  {
    id: "mep",
    icon: Zap,
    image: mepImg,
    label: "MEP Modelling",
    tagline: "Every duct, pipe and cable tray — coordinated.",
    // ... rest same
    description:
      "Our MEP models integrate mechanical, electrical and plumbing systems into a single federated environment — resolving spatial conflicts before they reach site and enabling accurate quantity extraction.",
    capabilities: [
      "HVAC ductwork & plant rooms",
      "Piping systems & drainage networks",
      "Electrical containment & distribution",
      "Fire protection & suppression systems",
      "Cable tray & conduit routing",
      "Plant equipment & access clearances",
    ],
    tools: ["Revit MEP", "Navisworks", "BIM Collab", "Solibri"],
    lodStages: [
      { lod: "LOD 100", phase: "Feasibility", desc: "Schematic zones indicating plant room locations, riser positions and main service corridor routes for spatial planning." },
      { lod: "LOD 200", phase: "Scheme Design", desc: "Indicative routing of primary ductwork, pipework and containment with approximate sizing for spatial allocation." },
      { lod: "LOD 300", phase: "Detailed Design", desc: "Fully routed systems with accurate pipe diameters, duct sizes, insulation, fittings and equipment specifications for coordination." },
      { lod: "LOD 350", phase: "Construction", desc: "Hanger locations, penetration sleeves, access panels and installation sequences with support steelwork for on-site execution." },
      { lod: "LOD 400–500", phase: "As-Built", desc: "Verified installed systems with actual equipment serial numbers, commissioning data and maintenance parameters." },
    ],
  },
  {
    id: "architectural",
    icon: PenTool,
    image: architecturalImg,
    label: "Architectural Modelling",
    tagline: "Precision detailing that builds confidence.",
    // ... rest same
    description:
      "We produce coordinated architectural BIM models including wall build-ups, schedules, finishes and facade detailing through to construction documentation.",
    capabilities: [
      "Wall build-ups & partition systems",
      "Curtain wall & facade detailing",
      "Door, window & ironmongery schedules",
      "Room data sheets & finish schedules",
      "Ceiling plans & bulkhead detailing",
      "Stair, balustrade & handrail modelling",
    ],
    tools: ["Revit Architecture", "AutoCAD", "Dynamo", "Enscape"],
    lodStages: [
      { lod: "LOD 100", phase: "Feasibility", desc: "Conceptual massing showing building footprint, height, volume and orientation for early design exploration and planning." },
      { lod: "LOD 200", phase: "Scheme Design", desc: "Generic walls, floors, roofs with approximate openings, preliminary room layouts and indicative material assignments." },
      { lod: "LOD 300", phase: "Detailed Design", desc: "Specific wall assemblies, accurate openings with frame details, material specifications, room finishes and ceiling layouts." },
      { lod: "LOD 350", phase: "Construction", desc: "Fully detailed junctions, thresholds, expansion joints, tile layouts and construction-ready documentation with annotation." },
      { lod: "LOD 400–500", phase: "As-Built", desc: "Verified installed conditions with actual product data, warranty information and maintenance schedules for facilities management." },
    ],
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
    desc: "Structured data drops in COBie format validated and FM-ready, aligned with ISO 19650 requirements.",
  },
  {
    num: "05",
    title: "CDE Setup & Management",
    desc: "Common Data Environment configuration on ACC, Asite, Viewpoint and SharePoint with full workflow governance.",
  },
];

interface ServicesSectionProps {
  isHome?: boolean;
}

const ServicesSection = ({ isHome }: ServicesSectionProps) => {
  const [activeDiscipline, setActiveDiscipline] = useState("structural");
  const active = disciplines.find((d) => d.id === activeDiscipline)!;
  const ActiveIcon = active.icon;

  if (isHome) {
    return (
      <section id="services" className="py-24 md:py-32 bg-foreground border-b border-primary-foreground/10">
        <div className="container-wide">
          <div className="mb-16 relative">
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span 
                className="w-8 h-[2px] bg-accent" 
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              <span className="text-accent text-[13px] font-medium tracking-widest uppercase">
                Expertise
              </span>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              <motion.h2 
                className="font-heading text-3xl md:text-4xl lg:text-[2.8rem] font-bold text-primary-foreground leading-[1.1] text-balance"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Digital Engineering & <br /> Technical BIM Excellence
              </motion.h2>
              <motion.div 
                className="lg:ml-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <p className="text-primary-foreground/50 text-base leading-relaxed max-w-md mb-8">
                  We deliver LOD-compliant 3D BIM models for structural, MEP and
                  architectural disciplines across the UK's critical infrastructure.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-accent text-sm font-bold hover:gap-3 transition-all"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
            
            {/* Background Decorative Element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/5 blur-[100px] pointer-events-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {disciplines.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.id}
                  className="group relative h-[420px] overflow-hidden rounded-[60px_8px_60px_8px] border border-border/60 hover:border-accent/30 transition-all duration-700"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <motion.img
                      src={d.image}
                      alt={d.label}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    {/* Multi-layered overlays for depth and legibility - Softened for clarity */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/50 group-hover:to-black/40 transition-all duration-500" />
                    <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>

                  {/* Decorative Background Number */}
                  <div className="absolute top-10 left-10 font-heading text-7xl font-black text-white/[0.1] select-none leading-none group-hover:text-accent/[0.15] transition-colors duration-500">
                    0{i + 1}
                  </div>

                  {/* Corner accents */}
                  <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-white/20 group-hover:border-accent/60 transition-all duration-500" />

                  {/* Content Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8 flex flex-col justify-end transform transition-transform duration-500">
                    {/* Glassmorphic Panel for text - Switched to lighter, more premium glass */}
                    <div className="backdrop-blur-2xl bg-white/[0.04] border border-white/10 p-6 rounded-[40px_8px_40px_8px] group-hover:bg-white/[0.08] group-hover:border-white/20 transition-all duration-700 translate-y-2 group-hover:translate-y-0 shadow-2xl">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-xl bg-accent/20 border border-accent/30 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                          <Icon className="w-5 h-5 text-accent group-hover:text-white" strokeWidth={2} />
                        </div>
                        <h3 className="font-heading text-xl lg:text-2xl font-bold tracking-tight text-white group-hover:text-white transition-colors">
                          {d.label}
                        </h3>
                      </div>

                      <p className="text-white/80 text-[14px] font-medium leading-relaxed mb-4 group-hover:text-accent transition-colors duration-500">
                        {d.tagline}
                      </p>

                      <p className="text-white/70 text-[13px] leading-relaxed mb-6 opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[140px] md:group-hover:max-h-[120px] transition-all duration-700">
                        {d.description}
                      </p>

                      <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                        <Link
                          to={`/services/${d.id}`}
                          className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 group-hover:text-accent transition-all duration-300 flex items-center gap-3"
                        >
                          Discover More
                          <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <div className="w-1.5 h-1.5 rounded-full bg-white/40 group-hover:bg-accent transition-all duration-500 group-hover:scale-150" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-24 md:py-36">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-[13px] font-medium tracking-widest uppercase">
              Our Services
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-foreground leading-[1.1] text-balance">
              3D Modelling across every discipline and LOD stage
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-md lg:ml-auto">
              We deliver LOD-compliant 3D BIM models for structural, MEP and
              architectural disciplines — from conceptual massing through to
              as-built asset handover.
            </p>
          </div>
        </motion.div>

        {/* Discipline selector tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {disciplines.map((d) => {
            const Icon = d.icon;
            const isActive = d.id === activeDiscipline;
            return (
              <button
                key={d.id}
                onClick={() => setActiveDiscipline(d.id)}
                className={`group flex items-center gap-2.5 px-5 py-3 text-[11px] font-bold uppercase tracking-widest border transition-all duration-300 ${isActive
                  ? "bg-accent text-accent-foreground border-accent shadow-lg shadow-accent/10"
                  : "bg-card text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
                  }`}
              >
                <Icon className="w-4 h-4" strokeWidth={2} />
                {d.label}
              </button>
            );
          })}
        </motion.div>

        {/* Active discipline detail */}
        <motion.div
          key={activeDiscipline}
          className="bg-card border border-border p-8 md:p-12 lg:p-16 mb-6 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full -mr-32 -mt-32" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
            {/* Left — overview */}
            <div className="lg:col-span-5 relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <ActiveIcon className="w-5 h-5 text-accent" strokeWidth={2} />
                <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase">
                  {active.label}
                </span>
              </div>
              <h3 className="font-heading text-3xl md:text-4xl font-bold leading-[1.05] mb-4 tracking-tight text-foreground">
                {active.tagline}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                {active.description}
              </p>

              {/* Capabilities */}
              <div className="mb-8">
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3 block">
                  Capabilities
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {active.capabilities.map((c) => (
                    <li
                      key={c}
                      className="text-foreground text-xs leading-relaxed flex items-start gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-2 mb-10">
                {active.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-wider border border-border/50"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold text-[11px] uppercase tracking-widest hover:bg-accent hover:text-accent-foreground transition-all duration-500 shadow-xl shadow-primary/10"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right — LOD stages */}
            <div className="lg:col-span-7 relative z-10 lg:pl-10 lg:border-l border-border/50">
              <div className="flex items-center gap-2 mb-8">
                <Layers className="w-4 h-4 text-accent" strokeWidth={2} />
                <span className="text-muted-foreground text-[10px] font-bold tracking-[0.15em] uppercase">
                  LOD Progression — {active.label}
                </span>
              </div>
              <div className="space-y-4">
                {active.lodStages.map((stage, i) => (
                  <motion.div
                    key={stage.lod}
                    className="p-5 bg-secondary/30 border border-border/40 hover:border-accent/40 shadow-sm transition-all duration-300 relative overflow-hidden group/item"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-2xl group-hover/item:bg-accent/10 transition-colors duration-500" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-accent text-xs font-black tracking-widest uppercase">
                          {stage.lod}
                        </span>
                        <span className="h-[1px] w-4 bg-border" />
                        <span className="text-foreground text-[13px] font-bold uppercase tracking-tight">
                          {stage.phase}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {stage.desc}
                      </p>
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
            <span className="text-muted-foreground text-[13px] font-medium tracking-widest uppercase">
              Supporting Services
            </span>
          </div>

          <div className="border-t border-border">
            {supportingServices.map((service, i) => (
              <Link
                key={service.num}
                to="/contact"
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 md:py-8 border-b border-border items-start cursor-pointer"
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
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
