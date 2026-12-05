import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import { bimPhases, bimServicesByPhase, type BIMPhase } from "@/data/bimServicesData";

import structuralImg from "../assets/expertise/structural.png";
import mepImg from "../assets/expertise/mep.png";
import architecturalImg from "../assets/expertise/architectural.png";

const disciplines = [
{
  id: "structural",
  image: structuralImg,
  label: "Structural Modelling",
  tagline: "Load-bearing precision from foundation to roof.",
  description:
  "We model complete structural systems — concrete frames, steel connections, post-tensioned slabs, foundations and retaining walls — with geometry accurate enough for fabrication and clash-free coordination.",
  capabilities: [
  "Reinforced concrete frames & slabs",
  "Structural steelwork with connections",
  "Foundation systems & piling layouts",
  "Precast element detailing",
  "Rebar modelling & scheduling",
  "Structural analysis integration"],
  tools: ["Revit Structure", "Tekla Structures", "ETABS", "Robot Structural"],
  lodStages: [
  { lod: "LOD 100", phase: "Feasibility", desc: "Massing volumes showing structural grid, floor-to-floor heights and overall building envelope for early-stage feasibility." },
  { lod: "LOD 200", phase: "Scheme Design", desc: "Generic structural elements — beams, columns, slabs — with approximate sizes and spatial relationships for design development." },
  { lod: "LOD 300", phase: "Detailed Design", desc: "Accurate member sizes, connection types, material grades and reinforcement layouts suitable for coordination and clash detection." },
  { lod: "LOD 350", phase: "Construction", desc: "Fully detailed connections, embed plates, bracketry, pour sequences and construction joints for fabrication-level output." },
  { lod: "LOD 400–500", phase: "As-Built", desc: "Verified as-built geometry with installed reinforcement, actual steel connections and structural monitoring data for asset handover." }]
},
{
  id: "mep",
  image: mepImg,
  label: "MEP Modelling",
  tagline: "Every duct, pipe and cable tray — coordinated.",
  description:
  "Our MEP models integrate mechanical, electrical and plumbing systems into a single federated environment — resolving spatial conflicts before they reach site and enabling accurate quantity extraction.",
  capabilities: [
  "HVAC ductwork & plant rooms",
  "Piping systems & drainage networks",
  "Electrical containment & distribution",
  "Fire protection & suppression systems",
  "Cable tray & conduit routing",
  "Plant equipment & access clearances"],
  tools: ["Revit MEP", "Navisworks", "BIM Collab", "Solibri"],
  lodStages: [
  { lod: "LOD 100", phase: "Feasibility", desc: "Schematic zones indicating plant room locations, riser positions and main service corridor routes for spatial planning." },
  { lod: "LOD 200", phase: "Scheme Design", desc: "Indicative routing of primary ductwork, pipework and containment with approximate sizing for spatial allocation." },
  { lod: "LOD 300", phase: "Detailed Design", desc: "Fully routed systems with accurate pipe diameters, duct sizes, insulation, fittings and equipment specifications for coordination." },
  { lod: "LOD 350", phase: "Construction", desc: "Hanger locations, penetration sleeves, access panels and installation sequences with support steelwork for on-site execution." },
  { lod: "LOD 400–500", phase: "As-Built", desc: "Verified installed systems with actual equipment serial numbers, commissioning data and maintenance parameters." }]
},
{
  id: "architectural",
  image: architecturalImg,
  label: "Architectural Modelling",
  tagline: "Precision detailing that builds confidence.",
  description:
  "We produce coordinated architectural BIM models including wall build-ups, schedules, finishes and facade detailing through to construction documentation.",
  capabilities: [
  "Wall build-ups & partition systems",
  "Curtain wall & facade detailing",
  "Door, window & ironmongery schedules",
  "Room data sheets & finish schedules",
  "Ceiling plans & bulkhead detailing",
  "Stair, balustrade & handrail modelling"],
  tools: ["Revit Architecture", "AutoCAD", "Dynamo", "Enscape"],
  lodStages: [
  { lod: "LOD 100", phase: "Feasibility", desc: "Conceptual massing showing building footprint, height, volume and orientation for early design exploration and planning." },
  { lod: "LOD 200", phase: "Scheme Design", desc: "Generic walls, floors, roofs with approximate openings, preliminary room layouts and indicative material assignments." },
  { lod: "LOD 300", phase: "Detailed Design", desc: "Specific wall assemblies, accurate openings with frame details, material specifications, room finishes and ceiling layouts." },
  { lod: "LOD 350", phase: "Construction", desc: "Fully detailed junctions, thresholds, expansion joints, tile layouts and construction-ready documentation with annotation." },
  { lod: "LOD 400–500", phase: "As-Built", desc: "Verified installed conditions with actual product data, warranty information and maintenance schedules for facilities management." }]
}];


const supportingServices = [
{
  num: "01",
  title: "Information Management & Coordination",
  desc: "ISO 19650 protocols, EIR/BEP architecture, and federated Information delivery for Tier-1 programmes."
},
{
  num: "02",
  title: "Automated Clash Analytics",
  desc: "Algorithmic conflict resolution using logic-based grouping to eliminate 90% of manual coordination friction."
},
{
  num: "03",
  title: "4D & 5D Intelligence",
  desc: "Synchronising construction schedules and quantity-based cost models directly with the digital asset."
},
{
  num: "04",
  title: "COBie & Lifecycle Data",
  desc: "Validated asset data delivery for facility management, ensuring zero-gap handover from construction to ops."
},
{
  num: "05",
  title: "CDE Architecture & Governance",
  desc: "Strategic setup of Common Data Environments with automated ISO 19650 workflow enforcement."
}];

interface ServicesSectionProps {
  isHome?: boolean;
}

const ServicesSection = ({ isHome }: ServicesSectionProps) => {
  const [activeDiscipline, setActiveDiscipline] = useState("structural");
  const active = disciplines.find((d) => d.id === activeDiscipline)!;
  const [activePhase, setActivePhase] = useState<BIMPhase>("design");
  const phase = bimPhases.find((p) => p.id === activePhase)!;

  if (isHome) {
    return (
      <section id="services" className="py-16 md:py-36 border-b border-border/10 bg-background">
        <div className="container-wide">
          <div className="mb-20 relative">
            <motion.div
              className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}>
              
              <motion.span
                className="w-12 h-[2px] bg-accent"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }} />
              
              <span className="text-accent text-[11px] font-black tracking-[0.4em] uppercase">
                Expertise
              </span>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
              <motion.h2
                className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-[0.9] tracking-tighter uppercase"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}>
                Digital Engineering <br /> & <span className="text-muted-foreground/30">Technical</span> Excellence
              </motion.h2>
              <motion.div
                className="lg:ml-auto"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}>
                
                <p className="text-muted-foreground text-lg leading-relaxed max-w-md mb-10 font-medium tracking-tight">
                  We deliver LOD-compliant 3D models for architectural, structural and MEP disciplines across Global critical infrastructure.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-4 text-accent text-[11px] font-black uppercase tracking-[0.3em] hover:text-foreground transition-all group shadow-xl">
                  Explore Services
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/20 border border-border/10">
            {disciplines.map((d, i) => (
              <motion.div
                key={d.id}
                className="group relative h-[480px] overflow-hidden bg-background"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}>
                
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={d.image}
                    alt={d.label}
                    className="w-full h-full object-cover grayscale opacity-50 transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/95 group-hover:to-background/80 transition-all duration-700" />
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-10 flex flex-col justify-end">
                  <span className="text-accent text-[10px] font-black tracking-[0.4em] uppercase mb-4 opacity-60">
                    DI0{i + 1}
                  </span>
                  <h3 className="font-heading text-3xl font-black tracking-tighter text-foreground mb-4 uppercase leading-none">
                    {d.label}
                  </h3>
                  <p className="text-muted-foreground text-[11px] font-black uppercase tracking-[0.1em] leading-relaxed mb-8 opacity-60 group-hover:opacity-100 group-hover:text-accent transition-all duration-500">
                    {d.tagline}
                  </p>
                  <Link
                    to={`/services/${d.id}`}
                    className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground group-hover:text-accent transition-all duration-300 flex items-center gap-3">
                    Discover More
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>);
  }

  return (
    <section id="services" className="py-16 md:py-36 bg-background">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[2px] bg-accent" />
            <span className="text-accent text-[11px] font-black tracking-[0.4em] uppercase">
              Our Services
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-[0.9] tracking-tighter uppercase">
              LOD <span className="text-muted-foreground/30">Precision</span> across Disciplines
            </h2>
            <p className="text-lg leading-relaxed lg:mr-auto max-w-md font-medium tracking-tight text-muted-foreground">
              We deliver LOD-compliant digital assets for architectural, structural and MEP disciplines — from conceptual massing to Global asset handover.
            </p>
          </div>
        </motion.div>

        {/* Discipline selector tabs */}
        <motion.div
          className="flex flex-wrap gap-px bg-border/20 border border-border/10 mb-10 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}>
          
          {disciplines.map((d) => {
            const isActive = d.id === activeDiscipline;
            return (
              <button
                key={d.id}
                onClick={() => setActiveDiscipline(d.id)}
                className={`flex-1 min-w-[200px] px-10 py-6 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-700 ${isActive ?
                "bg-accent text-accent-foreground" :
                "bg-background text-muted-foreground hover:bg-secondary/50 hover:text-foreground"}`
                }>
                {d.label}
              </button>);
          })}
        </motion.div>

        {/* Active discipline detail */}
        <motion.div
          key={activeDiscipline}
          className="bg-secondary/10 border border-border/10 p-6 md:p-10 lg:p-20 mb-10 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Left — overview */}
            <div className="lg:col-span-5 relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-accent text-[9px] font-black tracking-[0.4em] uppercase opacity-60">
                  DISCIPLINE OVERVIEW
                </span>
              </div>
              <h3 className="font-heading text-4xl lg:text-5xl font-black leading-none mb-8 tracking-tighter text-foreground uppercase">
                {active.tagline}
              </h3>
              <p className="text-sm leading-relaxed mb-12 text-muted-foreground font-medium">
                {active.description}
              </p>

              {/* Capabilities */}
              <div className="mb-12">
                <span className="text-[10px] font-black tracking-[0.3em] uppercase text-accent mb-6 block">
                  Core Capabilities
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {active.capabilities.map((c) =>
                  <li
                    key={c}
                    className="text-foreground text-[11px] font-black uppercase tracking-[0.1em] flex items-start gap-3 opacity-70 hover:opacity-100 transition-opacity">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1 shrink-0" />
                      {c}
                    </li>
                  )}
                </ul>
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-2 mb-16">
                {active.tools.map((tool) =>
                <span
                  key={tool}
                  className="px-4 py-2 bg-background text-foreground text-[9px] font-black uppercase tracking-[0.2em] border border-border/20 shadow-sm">
                    {tool}
                  </span>
                )}
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-5 px-14 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group">
                Discuss Strategy
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            </div>

            {/* Right — LOD stages */}
            <div className="lg:col-span-7 relative z-10 lg:pl-16 lg:border-l border-border/10">
              <div className="flex items-center gap-4 mb-10">
                <span className="text-muted-foreground text-[9px] font-black tracking-[0.3em] uppercase opacity-40">
                  LOD PROGRESSION ARCHITECTURE
                </span>
              </div>
              <div className="space-y-4">
                {active.lodStages.map((stage, i) =>
                <motion.div
                  key={stage.lod}
                  className="p-8 bg-background border border-border/10 hover:border-accent/40 transition-all duration-700 relative overflow-hidden group/stage"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}>
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-accent text-xs font-black tracking-[0.2em] uppercase">
                          {stage.lod}
                        </span>
                        <span className="h-px w-6 bg-border/20 group-hover/stage:w-12 group-hover/stage:bg-accent/40 transition-all duration-700" />
                        <span className="text-foreground text-[11px] font-black uppercase tracking-widest opacity-60 group-hover/stage:opacity-100 transition-opacity">
                          {stage.phase}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-[12px] leading-relaxed font-medium">
                        {stage.desc}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* BIM services by phase */}
        <motion.div
          className="mt-24 md:mt-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>

          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[2px] bg-accent" />
            <span className="text-accent text-[11px] font-black tracking-[0.4em] uppercase">
              BIM Services
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-[0.9] tracking-tighter uppercase">
              Across the <span className="text-muted-foreground/30">Project</span> Lifecycle
            </h2>
            <p className="text-lg leading-relaxed lg:mr-auto max-w-md font-medium tracking-tight text-muted-foreground">
              {phase.intro}
            </p>
          </div>

          <div className="flex flex-wrap gap-px bg-border/20 border border-border/10 mb-8 overflow-hidden">
            {bimPhases.map((p) => {
              const isActive = p.id === activePhase;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePhase(p.id)}
                  className={`flex-1 min-w-[160px] px-8 py-5 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-700 ${isActive ?
                  "bg-accent text-accent-foreground" :
                  "bg-background text-muted-foreground hover:bg-secondary/50 hover:text-foreground"}`
                  }>
                  {p.label}
                </button>);
            })}
          </div>

          <motion.div
            key={activePhase}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            {bimServicesByPhase[activePhase].map((service, i) => {
              const to = service.slug ?
              `/services/bim/${service.slug}` :
              activePhase === "staffing" ? "/services/staffing" : "/contact";
              return (
                <Link
                  key={service.title}
                  to={to}
                  className="group flex flex-col p-8 bg-background border border-border/20 hover:border-accent/40 hover:bg-secondary/10 transition-all duration-700">
                  <span className="text-muted-foreground/40 text-[10px] font-black tracking-[0.3em] uppercase mb-6 group-hover:text-accent transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-xl font-black text-foreground group-hover:text-accent transition-colors duration-500 uppercase tracking-tighter leading-none mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-[13px] font-medium leading-relaxed mb-8 flex-1">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground group-hover:text-accent transition-colors">
                    {service.slug ? "Explore Service" : activePhase === "staffing" ? "View Staffing" : "Enquire"}
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </span>
                </Link>);
            })}
          </motion.div>
        </motion.div>

        {/* Supporting services */}
        <motion.div
          className="mt-24 md:mt-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          
          <div className="flex items-center gap-4 mb-10">
            <span className="w-12 h-[2px] bg-accent" />
            <span className="text-accent text-[11px] font-black tracking-[0.4em] uppercase">
              Supporting Infrastructure
            </span>
          </div>

          <div className="border-y border-border/10 divide-y divide-border/10">
            {supportingServices.map((service) =>
            <Link
              key={service.num}
              to="/contact"
              className="group grid grid-cols-1 md:grid-cols-12 gap-8 py-12 items-center cursor-pointer hover:bg-secondary/10 transition-all duration-700 px-8">
              
                <span className="md:col-span-1 text-muted-foreground/20 text-xs font-black tracking-widest uppercase group-hover:text-accent group-hover:opacity-100 transition-all">
                  {service.num}
                </span>
                <h3 className="md:col-span-4 font-heading text-2xl font-black text-foreground group-hover:text-accent transition-colors duration-500 uppercase tracking-tighter leading-none">
                  {service.title}
                </h3>
                <p className="md:col-span-6 text-muted-foreground text-[13px] font-medium leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                  {service.desc}
                </p>
                <div className="md:col-span-1 flex items-center justify-end">
                  <span className="w-12 h-12 rounded-full border border-border/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-background transition-all duration-700 group-hover:translate-x-2">→</span>
                </div>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>);
};

export default ServicesSection;
