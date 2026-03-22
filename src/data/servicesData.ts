import structuralImg from "../assets/expertise/structural.png";
import mepImg from "../assets/expertise/mep.png";
import architecturalImg from "../assets/expertise/architectural.png";
import { 
  Users, 
  UserCheck, 
  Building2, 
  HardHat, 
  Settings, 
  Map, 
  Gem, 
  Database, 
  Activity, 
  Scan, 
  Compass
} from "lucide-react";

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
    icon: null,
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
    icon: null,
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
    icon: null,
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

export interface SupportingService {
  id: string;
  num: string;
  title: string;
  tagline: string;
  desc: string;
  detailedDesc: string;
  image: string;
  capabilities: string[];
  benefits: string[];
}

export const supportingServices: SupportingService[] = [
  {
    id: "iso-19650",
    num: "01",
    title: "ISO 19650 Protocols",
    tagline: "International excellence in information management.",
    desc: "Rigorous implementation of ISO 19650 standards, ensuring global compliance and data security.",
    detailedDesc: "We provide expert consultancy to align your project workflows with the ISO 19650 international standard. This ensures a consistent approach to managing information throughout the lifecycle of built assets, reducing risk and improving quality across global project teams.",
    image: "https://images.unsplash.com/photo-1454165833772-d99628a5ffef?q=80&w=1200",
    capabilities: [
      "Information Management (OIR, PIR, AIR)",
      "Standard Alignment Workshops",
      "Process Mapping to ISO 19650",
      "Information Delivery Cycles",
      "Responsibility Matrix Development",
      "Compliance Auditing"
    ],
    benefits: [
      "Global project compatibility",
      "Reduced legal and operational risk",
      "Improved data governance",
      "Streamlined information exchange"
    ]
  },
  {
    id: "eir-bep",
    num: "02",
    title: "EIR & BEP Creation",
    tagline: "Strategic documentation for project success.",
    desc: "Developing Exchange Information Requirements (EIR) and BIM Execution Plans (BEP) that define clarity.",
    detailedDesc: "We bridge the gap between client requirements and technical execution. By drafting precise EIRs and responding with robust BEPs, we ensure all stakeholders have a clear roadmap for digital delivery, minimizing ambiguity and maximizing efficiency.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200",
    capabilities: [
      "EIR Authoring & Stakeholder Alignment",
      "Pre-contract & Post-contract BEP",
      "TIDP & MIDP Development",
      "Software & Version Control Protocols",
      "LOD/LOI Definition",
      "Collaboration Workflow Design"
    ],
    benefits: [
      "Clear technical accountability",
      "Reduced scope creep",
      "Standardized delivery formats",
      "Aligned stakeholder expectations"
    ]
  },
  {
    id: "automated-clash",
    num: "03",
    title: "Automated Clash Review",
    tagline: "Algorithm-driven conflict resolution.",
    desc: "Leveraging advanced algorithms to identify and categorize spatial conflicts with precision.",
    detailedDesc: "Moving beyond basic clash detection, our automated review process uses logic-based grouping and advanced filtering to pinpoint critical issues. This allows engineering teams to focus on solving high-impact problems rather than wading through thousands of redundant data points.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200",
    capabilities: [
      "Matrix-based Clash Analysis",
      "Automated Grouping Logic",
      "Redundancy Elimination",
      "Clearance & Tolerance Testing",
      "Dashboard-based Analytics",
      "Dynamic Report Generation"
    ],
    benefits: [
      "90% reduction in manual review time",
      "Elimination of false positives",
      "Earlier detection of critical issues",
      "Data-driven coordination progress"
    ]
  },
  {
    id: "coordination-workshops",
    num: "04",
    title: "Coordination Workshops",
    tagline: "Live multi-discipline problem solving.",
    desc: "Facilitating intensive, live sessions to resolve complex spatial and technical conflicts.",
    detailedDesc: "We lead collaborative workshops where architects, engineers, and contractors solve problems in real-time within the federated model. These high-impact sessions ensure decisions are made collectively and implemented immediately, driving the project towards clash-free status.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    capabilities: [
      "Multi-discipline Live Federation",
      "Real-time Conflict Resolution",
      "Issue Tracking (BIM Track / BIMcollab)",
      "Action Item Management",
      "Stakeholder Mediation",
      "Design Intent Preservation"
    ],
    benefits: [
      "Immediate decision making",
      "Improved inter-discipline relationships",
      "Zero-clash construction models",
      "Significant on-site re-work cost savings"
    ]
  },
  {
    id: "bim-4d-scheduling",
    num: "05",
    title: "4D BIM Scheduling",
    tagline: "Time as a visual dimension.",
    desc: "Integrating construction programmes directly into the 3D model for visual sequencing.",
    detailedDesc: "Our 4D services bring the project schedule to life. By linking time to geometry, we enable project teams to visualize the entire construction sequence, identify logistical bottlenecks, and optimize site layouts before a single shovel hits the ground.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",
    capabilities: [
      "Model-to-Schedule Linking",
      "Visual Sequence Validation",
      "Logistics & Access Simulation",
      "Optioneering & Scenario Testing",
      "Progressive Appearance Modelling",
      "Health & Safety Simulations"
    ],
    benefits: [
      "Identifies programme logic errors",
      "Optimizes site logistics",
      "Enhanced stakeholder communication",
      "Reduced construction delays"
    ]
  },
  {
    id: "bim-5d-cost",
    num: "06",
    title: "5D Cost Management",
    tagline: "Real-time quantity and cost intelligence.",
    desc: "Extracting precise quantities and cost data directly from the BIM environment.",
    detailedDesc: "5D BIM transforms the model into a live financial tool. We extract accurate quantity take-offs directly from the coordinated geometry, providing cost managers with highly reliable data for estimation, procurement, and progress-based payment validation.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200",
    capabilities: [
      "Automated Quantity Take-off (QTO)",
      "Cost Model Federation",
      "Real-time Budget Tracking",
      "Variation Impact Analysis",
      "Procurement Logistics Support",
      "Interim Payment Validation"
    ],
    benefits: [
      "Superior budget predictability",
      "Reduced quantity human error",
      "Instant impact analysis for changes",
      "Auditable data-driven cost reports"
    ]
  },
  {
    id: "cobie-delivery",
    num: "07",
    title: "COBie Data Delivery",
    tagline: "Digital assets ready for operation.",
    desc: "Structured asset data delivery validated for facility management and O&M systems.",
    detailedDesc: "We ensure the 'I' in BIM is ready for the operational phase. Our COBie specialists manage the collection, validation, and delivery of asset data, ensuring a seamless handover from the construction team to the facility managers with 'right-first-time' information.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
    capabilities: [
      "Asset Information Model (AIM) Setup",
      "COBie Sheet Generation",
      "Data Validation & Quality Checks",
      "Parameter Mapping to FM Systems",
      "FM Provider Alignment",
      "Lifecycle Data Governance"
    ],
    benefits: [
      "Zero-gap handover to Operations",
      "Reduced O&M mobilization costs",
      "Reliable digital asset register",
      "FM-ready data from day one"
    ]
  },
  {
    id: "cde-setup",
    num: "08",
    title: "CDE Setup & Governance",
    tagline: "The single source of truth.",
    desc: "Deploying and managing Common Data Environments with strict ISO 19650 workflows.",
    detailedDesc: "We architect the digital infrastructure for your project. By setting up and managing CDE platforms (ACC, Asite, Viewpoint), we ensure full audit trails, standardized naming conventions, and controlled information flow as per international requirements.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=1200",
    capabilities: [
      "Platform Selection & Config",
      "Folder Structure & Permissioning",
      "ISO 19650 Workflow Automation",
      "Automated Naming Convention Checks",
      "CDE Health Audits",
      "Cross-platform Data Migration"
    ],
    benefits: [
      "Elimination of information duplication",
      "Full audit trail for accountability",
      "Single version of the truth",
      "Significant reduction in search time"
    ]
  },
];

export const staffingRoles = [
  { title: "Information Managers", icon: UserCheck, desc: "Strategic digital leadership for complex project portfolios.", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop" },
  { title: "BIM Coordinators", icon: Settings, desc: "Technical multi-discipline integration and clash management.", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" },
  { title: "Architectural BIM Modelers", icon: Building2, desc: "High-precision architectural detailing and documentation.", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1200&auto=format&fit=crop" },
  { title: "Structural BIM Modelers", icon: HardHat, desc: "Complex structural geometry and connection modelling.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" },
  { title: "MEPF BIM Modelers", icon: Activity, desc: "Coordinated services routing for high-compliance projects.", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop" },
  { title: "Infrastructure BIM Leads", icon: Gem, desc: "Specialists for NHAI, large-scale bridges and rail corridors.", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop" },
  { title: "GIS Specialists", icon: Map, desc: "Bridging architectural precision with geospatial context.", image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" },
  { title: "Digital Twin Specialists", icon: Compass, desc: "IoT integration for living building operational data.", image: "https://images.unsplash.com/photo-1510673398445-94f476ef2cbc?q=80&w=1200&auto=format&fit=crop" },
  { title: "Scan-to-BIM Experts", icon: Scan, desc: "Point cloud processing into as-built digital intelligence.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop" },
  { title: "Civil 3D Professionals", icon: Users, desc: "Advanced corridor modelling for linear infrastructure.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop" },
  { title: "BIM Data Analysts", icon: Database, desc: "Strategic COBie and asset data governance.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop" },
];

export const vettingProtocol = [
  { t: "Technical Mastery", d: "Exhaustive testing in Revit, Civil 3D, and Advanced Navisworks workflows." },
  { t: "Standard Alignment", d: "Rigorous vetting for COBie, IFC, and international ISO 19650 protocols." },
  { t: "Project Intelligence", d: "Strategic focus on communication, leadership, and cross-border digital delivery." }
];

export const staffingCTA = {
  title: "TRANSFORM YOUR TEAM",
  highlight: "YOUR TEAM",
  desc: "Access our exclusive global matrix of technical experts. Quality guaranteed at scale.",
  button: "Initialize Search"
};
