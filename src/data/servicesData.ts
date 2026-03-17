import { Building2, Zap, PenTool, Layers, Boxes, Eye, Ruler, FileText, Calendar, Wrench, ScanLine, Cpu, Settings, Workflow, Trees } from "lucide-react";

import structuralImg from "../assets/expertise/structural.png";
import mepImg from "../assets/expertise/mep.png";
import architecturalImg from "../assets/expertise/architectural.png";

export interface Deliverable {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface LODStage {
  lod: string;
  phase: string;
  desc: string;
}

export interface Discipline {
  id: string;
  icon: any;
  image: string;
  label: string;
  tagline: string;
  description: string;
  capabilities: string[];
  tools: string[];
  lodStages: LODStage[];
}

export const disciplines: Discipline[] = [
  {
    id: "structural",
    icon: Building2,
    image: structuralImg,
    label: "Structural Modelling",
    tagline: "Load-bearing precision from foundation to roof.",
    description: "We model complete structural systems — concrete frames, steel connections, post-tensioned slabs, foundations and retaining walls — with geometry accurate enough for fabrication and clash-free coordination.",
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
    description: "Our MEP models integrate mechanical, electrical and plumbing systems into a single federated environment — resolving spatial conflicts before they reach site and enabling accurate quantity extraction.",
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
    description: "We produce coordinated architectural BIM models including wall build-ups, schedules, finishes and facade detailing through to construction documentation.",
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

export const supportingServices = [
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

export const staffingRoles = [
  { title: "BIM Managers", icon: Cpu, desc: "Strategic digital leadership for complex project portfolios.", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop" },
  { title: "BIM Coordinators", icon: Boxes, desc: "Technical multi-discipline integration and clash management.", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" },
  { title: "Architectural BIM Modelers", icon: Layers, desc: "High-precision architectural detailing and documentation.", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1200&auto=format&fit=crop" },
  { title: "Structural BIM Modelers", icon: Ruler, desc: "Complex structural geometry and connection modelling.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" },
  { title: "MEPF BIM Modelers", icon: Workflow, desc: "Coordinated services routing for high-compliance projects.", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop" },
  { title: "Infrastructure BIM Leads", icon: Workflow, desc: "Specialists for NHAI, large-scale bridges and rail corridors.", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop" },
  { title: "GIS Specialists", icon: Layers, desc: "Bridging architectural precision with geospatial context.", image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" },
  { title: "Digital Twin Specialists", icon: Cpu, desc: "IoT integration for living building operational data.", image: "https://images.unsplash.com/photo-1510673398445-94f476ef2cbc?q=80&w=1200&auto=format&fit=crop" },
  { title: "Scan-to-BIM Experts", icon: ScanLine, desc: "Point cloud processing into as-built digital intelligence.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop" },
  { title: "Civil 3D Professionals", icon: Workflow, desc: "Advanced corridor modelling for linear infrastructure.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop" },
  { title: "BIM Data Analysts", icon: Calendar, desc: "Strategic COBie and asset data governance.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop" },
];

export const vettingProtocol = [
  { t: "Technical Mastery", d: "Exhaustive testing in Revit, Civil 3D, and Advanced Navisworks workflows." },
  { t: "Standard Alignment", d: "Rigorous vetting for COBie, IFC, and international ISO 19650 protocols." },
  { t: "Project Intelligence", d: "Strategic focus on communication, leadership, and cross-border digital delivery." }
];

export const staffingCTA = {
  title: "TRANSFORM YOUR TEAM",
  italic: "YOUR TEAM",
  desc: "Access our exclusive global matrix of technical experts. Quality guaranteed at scale.",
  button: "Initialize Search"
};
