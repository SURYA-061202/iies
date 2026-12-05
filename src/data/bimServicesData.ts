export interface Deliverable {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface BIMServiceDetail {
  title: string;
  phase: "Design" | "Construction" | "Operations";
  heroDescription: string;
  overviewTitle: string;
  overviewDescription: string;
  keyPoints: string[];
  deliverables: Deliverable[];
  process: ProcessStep[];
  industries: string[];
}

export const bimServiceDetails: Record<string, BIMServiceDetail> = {
  "lod-300-modelling": {
    title: "Design BIM Modelling (LOD 300)",
    phase: "Design",
    heroDescription:
      "Comprehensive LOD 300 modelling services for Architectural, Structural, MEP, Interior, Landscape, and Infrastructure projects with precise geometry and accurate specifications.",
    overviewTitle: "Precision Design Development",
    overviewDescription:
      "Our LOD 300 modelling services provide design-level Building Information Models that include accurate geometry, quantities, size, shape, location, and orientation of elements. These models serve as the foundation for coordination, clash detection, and design development across all disciplines.",
    keyPoints: [
      "Accurate 3D geometry with precise dimensions and locations",
      "Complete element specifications including materials and finishes",
      "Multi-discipline coordination across Architectural, Structural, and MEP",
      "Quantity take-offs for cost estimation and procurement planning",
      "Model-based design reviews and stakeholder presentations",
    ],
    deliverables: [
      {
        title: "Architectural Models",
        description:
          "Walls, floors, roofs, doors, windows, curtain walls, stairs, and finishes",
      },
      {
        title: "Structural Models",
        description:
          "Foundations, columns, beams, slabs, steel framing, and connections",
      },
      {
        title: "MEP Models",
        description:
          "HVAC systems, plumbing, electrical, fire protection layouts",
      },
      {
        title: "Coordination Reports",
        description:
          "Clash detection reports and resolution documentation",
      },
    ],
    process: [
      {
        title: "Requirements Analysis",
        description:
          "Review design documents, standards, and project-specific requirements",
      },
      {
        title: "Model Development",
        description:
          "Create discipline-specific models with accurate geometry and data",
      },
      {
        title: "Coordination",
        description:
          "Integrate models, run clash detection, and resolve conflicts",
      },
      {
        title: "Quality Assurance",
        description:
          "Validate models against standards and deliver final outputs",
      },
    ],
    industries: [
      "Commercial",
      "Healthcare",
      "Education",
      "Hospitality",
      "Industrial",
      "Infrastructure",
    ],
  },
  "bim-coordination": {
    title: "BIM Coordination",
    phase: "Design",
    heroDescription:
      "Expert multi-discipline BIM coordination services including clash detection, interference resolution, and seamless model integration for complex construction projects.",
    overviewTitle: "Seamless Multi-Discipline Integration",
    overviewDescription:
      "Our BIM Coordination services bring together all project disciplines into a unified, coordinated model. We identify and resolve conflicts before construction, significantly reducing RFIs, change orders, and costly on-site rework.",
    keyPoints: [
      "Automated clash detection across all building systems",
      "Prioritized clash resolution based on criticality and cost impact",
      "Coordinated ceiling heights and service zone management",
      "Regular coordination meetings and status reporting",
      "Integration with project schedules for 4D visualization",
    ],
    deliverables: [
      {
        title: "Federated Models",
        description:
          "Combined multi-discipline models for holistic project view",
      },
      {
        title: "Clash Reports",
        description:
          "Detailed reports with clash location, severity, and resolution status",
      },
      {
        title: "Coordination Drawings",
        description:
          "Section cuts and detail drawings showing coordinated systems",
      },
      {
        title: "Resolution Tracking",
        description:
          "Status tracking and documentation of all clash resolutions",
      },
    ],
    process: [
      {
        title: "Model Integration",
        description: "Compile discipline models into federated environment",
      },
      {
        title: "Clash Detection",
        description:
          "Run automated clash tests with customized tolerance settings",
      },
      {
        title: "Resolution Management",
        description:
          "Prioritize, assign, and track clash resolution activities",
      },
      {
        title: "Verification",
        description: "Validate resolutions and update models accordingly",
      },
    ],
    industries: [
      "Healthcare",
      "Data Centers",
      "Laboratories",
      "High-Rise",
      "Mixed-Use",
      "Industrial",
    ],
  },
  "visualization-vr": {
    title: "Visualization and VR",
    phase: "Design",
    heroDescription:
      "Immersive visualization solutions leveraging cutting-edge VR and AR technologies for design reviews, client presentations, and stakeholder engagement.",
    overviewTitle: "Immersive Design Experience",
    overviewDescription:
      "Transform your BIM models into stunning visualizations and immersive virtual reality experiences. Our visualization services help stakeholders understand design intent, make informed decisions, and approve designs with confidence.",
    keyPoints: [
      "Photorealistic renders for marketing and approvals",
      "Real-time VR walkthroughs for design validation",
      "AR overlays for on-site construction verification",
      "Interactive design options exploration",
      "Client presentation-ready visual content",
    ],
    deliverables: [
      {
        title: "3D Renderings",
        description:
          "High-quality photorealistic images for presentations and marketing",
      },
      {
        title: "VR Experiences",
        description:
          "Interactive virtual reality walkthroughs of the design",
      },
      {
        title: "Animation Videos",
        description:
          "Fly-through and walkthrough animations showcasing the project",
      },
      {
        title: "AR Applications",
        description:
          "Augmented reality apps for on-site visualization and verification",
      },
    ],
    process: [
      {
        title: "Asset Preparation",
        description: "Optimize BIM models and prepare materials/lighting",
      },
      {
        title: "Scene Setup",
        description:
          "Configure cameras, environments, and rendering settings",
      },
      {
        title: "Production",
        description: "Generate renders, VR builds, or animation sequences",
      },
      {
        title: "Delivery",
        description:
          "Package and deliver in appropriate formats for end users",
      },
    ],
    industries: [
      "Real Estate",
      "Hospitality",
      "Retail",
      "Cultural",
      "Residential",
      "Corporate",
    ],
  },
  "lod-400-modelling": {
    title: "LOD 400 Modelling",
    phase: "Construction",
    heroDescription:
      "Fabrication-ready LOD 400 models with complete detailing for construction, including connection details, assembly sequences, and manufacturing specifications.",
    overviewTitle: "Construction-Ready Detailing",
    overviewDescription:
      "Our LOD 400 modelling services produce fabrication-level detail required for construction and manufacturing. These models include precise detailing of connections, assemblies, and installation sequences to support prefabrication and on-site construction.",
    keyPoints: [
      "Fabrication-ready geometry with manufacturing tolerances",
      "Complete connection and assembly details",
      "Steel detailing with bolt patterns and weld specifications",
      "Rebar detailing with bar bending schedules",
      "Precast detailing with pour sequences and lifting points",
    ],
    deliverables: [
      {
        title: "Fabrication Models",
        description:
          "Models detailed to manufacturing specifications and tolerances",
      },
      {
        title: "Shop Drawings",
        description:
          "Production-ready drawings for steel, rebar, and precast elements",
      },
      {
        title: "Material Lists",
        description:
          "Detailed material lists and cut sheets for procurement",
      },
      {
        title: "Assembly Sequences",
        description:
          "Step-by-step installation and assembly documentation",
      },
    ],
    process: [
      {
        title: "Design Review",
        description:
          "Review approved design and identify fabrication requirements",
      },
      {
        title: "Detail Development",
        description:
          "Add fabrication details, connections, and specifications",
      },
      {
        title: "Coordination Check",
        description:
          "Verify against other trades and resolve final conflicts",
      },
      {
        title: "Production Output",
        description:
          "Generate shop drawings and fabrication data for manufacturing",
      },
    ],
    industries: [
      "Steel Fabrication",
      "Precast Concrete",
      "Structural",
      "Industrial",
      "Infrastructure",
      "Modular",
    ],
  },
  "shop-drawings": {
    title: "Shop Drawing Generation",
    phase: "Construction",
    heroDescription:
      "Detailed shop drawings extracted from BIM models for steel fabrication, rebar detailing, MEP installation, and precast manufacturing.",
    overviewTitle: "Production-Ready Documentation",
    overviewDescription:
      "Our shop drawing services translate BIM models into precise fabrication and installation drawings. These drawings provide the detailed information needed by fabricators, manufacturers, and installers to produce and install building components accurately.",
    keyPoints: [
      "Direct extraction from coordinated BIM models",
      "Compliance with fabrication standards and codes",
      "Detailed material specifications and finishes",
      "Clear dimensioning and annotation for field use",
      "Revision management and approval tracking",
    ],
    deliverables: [
      {
        title: "Steel Shop Drawings",
        description:
          "Erection plans, connection details, and piece drawings",
      },
      {
        title: "Rebar Schedules",
        description:
          "Bar bending schedules, placement drawings, and reinforcement details",
      },
      {
        title: "MEP Installation Drawings",
        description:
          "Spool drawings, hanger layouts, and installation details",
      },
      {
        title: "Precast Drawings",
        description:
          "Panel layouts, embed details, and production drawings",
      },
    ],
    process: [
      {
        title: "Model Preparation",
        description:
          "Ensure model accuracy and completeness for drawing extraction",
      },
      {
        title: "Drawing Generation",
        description:
          "Create detailed drawings with appropriate views and sections",
      },
      {
        title: "Annotation",
        description:
          "Add dimensions, notes, and specifications per standards",
      },
      {
        title: "Review & Submit",
        description:
          "Quality check and submit for approval with revision tracking",
      },
    ],
    industries: [
      "Structural Steel",
      "Reinforced Concrete",
      "MEP Systems",
      "Precast",
      "Curtain Wall",
      "Industrial",
    ],
  },
  "4d-scheduling": {
    title: "4D Construction Scheduling",
    phase: "Construction",
    heroDescription:
      "Visual construction sequencing linking 3D models with project schedules for optimized planning, progress tracking, and stakeholder communication.",
    overviewTitle: "Time-Based Project Visualization",
    overviewDescription:
      "Our 4D BIM services integrate project schedules with 3D models to create dynamic construction simulations. Visualize the construction sequence, identify scheduling conflicts, and optimize workflows before work begins on site.",
    keyPoints: [
      "Integration of CPM schedules with BIM models",
      "Visual identification of schedule conflicts and delays",
      "Construction sequence optimization and planning",
      "Progress tracking and earned value analysis",
      "Stakeholder presentations and planning reviews",
    ],
    deliverables: [
      {
        title: "4D Simulations",
        description:
          "Animated construction sequence showing project progression",
      },
      {
        title: "Schedule Analysis",
        description:
          "Visual reports identifying schedule conflicts and optimization opportunities",
      },
      {
        title: "Progress Reports",
        description:
          "Comparison of planned vs actual construction progress",
      },
      {
        title: "Site Logistics Plans",
        description:
          "Visualization of laydown areas, access routes, and equipment",
      },
    ],
    process: [
      {
        title: "Schedule Import",
        description:
          "Import and validate project schedule from P6 or MS Project",
      },
      {
        title: "Model Linking",
        description:
          "Link model elements to schedule activities by WBS or zone",
      },
      {
        title: "Simulation",
        description:
          "Generate construction sequence animation and validate logic",
      },
      {
        title: "Optimization",
        description:
          "Analyze sequence and recommend schedule improvements",
      },
    ],
    industries: [
      "Commercial",
      "Infrastructure",
      "Industrial",
      "Healthcare",
      "Mixed-Use",
      "Renovation",
    ],
  },
  "5d-cost-estimation": {
    title: "5D Cost Estimation",
    phase: "Construction",
    heroDescription:
      "BIM-based quantity takeoffs and cost estimation linking model elements to cost data for accurate budgeting, cost control, and value engineering.",
    overviewTitle: "Model-Based Cost Management",
    overviewDescription:
      "Our 5D BIM services connect quantity data from models directly to cost databases, enabling rapid and accurate cost estimation. Track budget throughout the project lifecycle and make informed decisions with real-time cost visibility.",
    keyPoints: [
      "Automated quantity extraction from BIM models",
      "Integration with cost databases and pricing systems",
      "Design option cost comparisons for value engineering",
      "Change impact analysis and cost forecasting",
      "Budget tracking and variance reporting",
    ],
    deliverables: [
      {
        title: "Quantity Takeoffs",
        description:
          "Detailed element quantities organized by CSI or UniFormat",
      },
      {
        title: "Cost Estimates",
        description:
          "Priced estimates linked to model elements and schedule",
      },
      {
        title: "VE Studies",
        description:
          "Value engineering analysis with design alternative comparisons",
      },
      {
        title: "Cash Flow Projections",
        description:
          "Time-phased cost projections based on schedule integration",
      },
    ],
    process: [
      {
        title: "Model Audit",
        description:
          "Verify model completeness and element classification",
      },
      {
        title: "Quantity Extraction",
        description:
          "Extract and organize quantities by specification or trade",
      },
      {
        title: "Cost Application",
        description: "Apply unit costs from databases or historical data",
      },
      {
        title: "Analysis & Reporting",
        description:
          "Generate estimates, comparisons, and cash flow projections",
      },
    ],
    industries: [
      "Commercial",
      "Institutional",
      "Healthcare",
      "Infrastructure",
      "Industrial",
      "Residential",
    ],
  },
  "scan-to-bim": {
    title: "Scan-to-BIM",
    phase: "Operations",
    heroDescription:
      "3D laser scanning and point cloud processing to create accurate as-built BIM models of existing structures, facilities, and infrastructure.",
    overviewTitle: "Reality Capture to BIM",
    overviewDescription:
      "Our Scan-to-BIM services transform point cloud data from laser scanning or photogrammetry into accurate, intelligent BIM models. Capture existing conditions with millimeter precision for renovation, retrofit, or facility management projects.",
    keyPoints: [
      "High-accuracy point cloud registration and processing",
      "Intelligent 3D modeling from scan data",
      "As-built documentation for existing facilities",
      "Deviation analysis comparing design to as-built",
      "Integration with existing BIM workflows",
    ],
    deliverables: [
      {
        title: "Registered Point Clouds",
        description:
          "Cleaned and registered scan data in standard formats",
      },
      {
        title: "As-Built BIM Models",
        description:
          "Accurate models of existing conditions at specified LOD",
      },
      {
        title: "Deviation Reports",
        description:
          "Analysis comparing scanned conditions to design models",
      },
      {
        title: "Documentation",
        description:
          "Floor plans, sections, and details derived from models",
      },
    ],
    process: [
      {
        title: "Data Acquisition",
        description:
          "Plan and execute laser scanning or photogrammetry capture",
      },
      {
        title: "Registration",
        description:
          "Register, clean, and optimize point cloud datasets",
      },
      {
        title: "Modelling",
        description:
          "Create intelligent BIM elements from point cloud references",
      },
      {
        title: "Quality Verification",
        description:
          "Validate model accuracy against scan data and deliverables",
      },
    ],
    industries: [
      "Renovation",
      "Historic Preservation",
      "Industrial",
      "Utilities",
      "Healthcare",
      "Infrastructure",
    ],
  },
  "digital-twins": {
    title: "Digital Twins",
    phase: "Operations",
    heroDescription:
      "Creating intelligent digital replicas of physical assets for real-time monitoring, predictive analytics, and lifecycle management.",
    overviewTitle: "Living Building Models",
    overviewDescription:
      "Our Digital Twin services create connected, intelligent replicas of your built assets. Link BIM models with IoT sensors, building systems, and operational data to enable real-time monitoring, predictive maintenance, and data-driven facility management.",
    keyPoints: [
      "Integration with building automation and IoT systems",
      "Real-time performance monitoring and visualization",
      "Predictive maintenance and asset lifecycle management",
      "Energy optimization and sustainability analytics",
      "Scenario simulation for operational planning",
    ],
    deliverables: [
      {
        title: "Connected BIM Models",
        description:
          "Models linked to live data from building systems and sensors",
      },
      {
        title: "Dashboard Interfaces",
        description:
          "Custom dashboards for monitoring, analytics, and control",
      },
      {
        title: "Maintenance Systems",
        description:
          "Predictive maintenance schedules based on asset performance",
      },
      {
        title: "Analytics Reports",
        description:
          "Insights on energy, space utilization, and operations",
      },
    ],
    process: [
      {
        title: "Asset Modeling",
        description:
          "Create or update BIM models with operational data requirements",
      },
      {
        title: "System Integration",
        description:
          "Connect models with BMS, IoT, and operational data sources",
      },
      {
        title: "Platform Development",
        description:
          "Build visualization and analytics interfaces for users",
      },
      {
        title: "Activation",
        description: "Deploy, train users, and establish ongoing support",
      },
    ],
    industries: [
      "Corporate Facilities",
      "Healthcare",
      "Data Centers",
      "Airports",
      "Campuses",
      "Smart Cities",
    ],
  },
  "facility-management": {
    title: "Facility Management BIM",
    phase: "Operations",
    heroDescription:
      "BIM-integrated facility management solutions for asset tracking, maintenance scheduling, space management, and building lifecycle optimization.",
    overviewTitle: "BIM for Building Operations",
    overviewDescription:
      "Our FM-BIM services help facility managers leverage BIM data for efficient building operations. Connect model data with CMMS, space management, and work order systems to streamline maintenance, optimize space utilization, and extend asset life.",
    keyPoints: [
      "Asset data integration with maintenance management systems",
      "Space management and occupancy optimization",
      "Work order generation from model-based asset data",
      "Warranty and lifecycle tracking for building components",
      "Emergency response planning with spatial context",
    ],
    deliverables: [
      {
        title: "FM-Ready Models",
        description:
          "Models enriched with COBie data and asset information",
      },
      {
        title: "CMMS Integration",
        description:
          "Connection between BIM assets and maintenance systems",
      },
      {
        title: "Space Databases",
        description:
          "Accurate space inventories linked to model geometry",
      },
      {
        title: "Handover Documentation",
        description:
          "Complete O&M documentation package for facility teams",
      },
    ],
    process: [
      {
        title: "Requirements Definition",
        description:
          "Define FM data requirements and system integration needs",
      },
      {
        title: "Data Enrichment",
        description:
          "Add COBie, asset, and maintenance data to BIM models",
      },
      {
        title: "System Integration",
        description:
          "Connect BIM data with CAFM/CMMS and space systems",
      },
      {
        title: "Training & Handover",
        description:
          "Train FM teams and transition to ongoing operations",
      },
    ],
    industries: [
      "Corporate",
      "Healthcare",
      "Education",
      "Government",
      "Retail Chains",
      "Manufacturing",
    ],
  },
  "landscape-modelling": {
    title: "Landscape BIM Modelling",
    phase: "Design",
    heroDescription:
      "Comprehensive landscape BIM modelling services for outdoor spaces, hardscapes, softscapes, irrigation systems, and site development with precise terrain modeling.",
    overviewTitle: "Integrated Landscape Design Solutions",
    overviewDescription:
      "Our Landscape BIM Modelling services deliver detailed 3D models of outdoor environments including terrain, vegetation, hardscapes, water features, and site infrastructure. We integrate landscape elements with architectural and civil models for complete site coordination.",
    keyPoints: [
      "Detailed terrain modeling with grading and drainage analysis",
      "Softscape design with plant schedules and maintenance zones",
      "Hardscape elements including paving, walls, and site furniture",
      "Irrigation system layout and water management planning",
      "Integration with architectural and civil engineering models",
    ],
    deliverables: [
      {
        title: "Terrain Models",
        description:
          "Accurate topographic models with contours, slopes, and drainage patterns",
      },
      {
        title: "Planting Plans",
        description:
          "Detailed plant schedules, layouts, and specification documents",
      },
      {
        title: "Hardscape Drawings",
        description:
          "Paving patterns, retaining walls, steps, and site furniture details",
      },
      {
        title: "Irrigation Layouts",
        description:
          "Complete irrigation system design with zones and equipment schedules",
      },
    ],
    process: [
      {
        title: "Site Analysis",
        description:
          "Review survey data, existing conditions, and project requirements",
      },
      {
        title: "Concept Development",
        description:
          "Create preliminary landscape design aligned with project vision",
      },
      {
        title: "Model Development",
        description:
          "Build detailed 3D landscape model with all site elements",
      },
      {
        title: "Coordination & Documentation",
        description:
          "Integrate with other disciplines and produce construction documents",
      },
    ],
    industries: [
      "Residential",
      "Commercial",
      "Hospitality",
      "Parks & Recreation",
      "Urban Development",
      "Educational Campus",
    ],
  },
  "mepf-modelling": {
    title: "MEPF BIM Modelling",
    phase: "Design",
    heroDescription:
      "Specialized Mechanical, Electrical, Plumbing, and Fire Protection (MEPF) BIM modelling services with detailed system design, coordination, and clash-free deliverables.",
    overviewTitle: "Comprehensive MEP & Fire Protection Solutions",
    overviewDescription:
      "Our MEPF BIM Modelling services cover all building services disciplines including HVAC systems, electrical distribution, plumbing networks, and fire protection systems. We deliver coordinated models that minimize conflicts and optimize system performance.",
    keyPoints: [
      "HVAC system design with ductwork, piping, and equipment modeling",
      "Electrical systems including power distribution, lighting, and low voltage",
      "Plumbing networks with domestic water, sanitary, and storm drainage",
      "Fire protection systems including sprinklers, standpipes, and fire alarms",
      "Multi-discipline coordination with clash detection and resolution",
    ],
    deliverables: [
      {
        title: "HVAC Models",
        description:
          "Complete mechanical systems with ducts, pipes, equipment, and controls",
      },
      {
        title: "Electrical Models",
        description:
          "Power distribution, lighting layouts, cable trays, and panel schedules",
      },
      {
        title: "Plumbing Models",
        description:
          "Water supply, drainage, fixtures, and equipment connections",
      },
      {
        title: "Fire Protection Models",
        description:
          "Sprinkler layouts, standpipe systems, and fire alarm device placement",
      },
    ],
    process: [
      {
        title: "System Analysis",
        description:
          "Review design criteria, codes, and performance requirements",
      },
      {
        title: "Model Development",
        description:
          "Create detailed discipline-specific models with accurate specifications",
      },
      {
        title: "Coordination",
        description:
          "Integrate all MEPF systems, detect clashes, and optimize routing",
      },
      {
        title: "Documentation",
        description:
          "Generate coordinated drawings, schedules, and specifications",
      },
    ],
    industries: [
      "Healthcare",
      "Data Centers",
      "Commercial High-Rise",
      "Industrial",
      "Hospitality",
      "Educational",
    ],
  },
};

export const serviceRoutes = Object.keys(bimServiceDetails).map((slug) => ({
  slug,
  title: bimServiceDetails[slug].title,
  phase: bimServiceDetails[slug].phase,
}));
export type BIMPhase = "design" | "construction" | "operations" | "staffing";

export interface BIMServiceItem {
  title: string;
  description: string;
  slug?: string;
}

export const bimPhases: { id: BIMPhase; label: string; intro: string }[] = [
  { id: "design", label: "Design", intro: "Design-stage modelling, coordination and visualisation across every discipline." },
  { id: "construction", label: "Construction", intro: "Fabrication-ready models, drawings, scheduling and cost intelligence for site delivery." },
  { id: "operations", label: "Operations", intro: "As-built capture and asset data that carries the model into facility operations." },
  { id: "staffing", label: "BIM Staffing", intro: "Skilled BIM professionals that scale your in-house team on demand." },
];

export const bimServicesByPhase: Record<BIMPhase, BIMServiceItem[]> = {
  design: [
    { title: "Design BIM Modelling", slug: "lod-300-modelling", description: "LOD 300 modelling for architectural, structural, interior, mechanical & HVAC, plumbing, electrical, landscape and infrastructure projects." },
    { title: "BIM Coordination", slug: "bim-coordination", description: "Clash detection, interference resolution and multi-discipline model integration for seamless project delivery." },
    { title: "Visualization and VR", slug: "visualization-vr", description: "Augmented and virtual reality solutions for immersive design reviews and client presentations." },
    { title: "MEPF BIM Modelling", slug: "mepf-modelling", description: "Mechanical, electrical, plumbing and fire protection modelling with detailed system design and clash-free deliverables." },
    { title: "Landscape BIM Modelling", slug: "landscape-modelling", description: "Landscape modelling for outdoor spaces, hardscapes, softscapes, irrigation systems and terrain." },
    { title: "BIM Component Creation", description: "9+ years of creating custom components and families for reuse across multiple projects." },
    { title: "Structural Consulting Engineering", description: "Dedicated structural consulting team with experience on more than 10 million sq ft of construction." },
    { title: "Architecture & Sustainable Design", description: "Architecture and sustainable design services that improve building performance and construction practices." },
  ],
  construction: [
    { title: "LOD 400 Modelling", slug: "lod-400-modelling", description: "Detailed LOD 400 models with clash detection to support the construction stage." },
    { title: "Shop Drawing Generation", slug: "shop-drawings", description: "Shop drawings used on site to carry out construction activities and speed up progress." },
    { title: "Bid and Pre-Bid Support", description: "Support from inception through the tendering stage with multiple solutions for easier execution." },
    { title: "4D Construction Scheduling", slug: "4d-scheduling", description: "Project schedules linked to 3D models for visual sequencing, timeline optimisation and progress tracking." },
    { title: "5D Cost Estimation", slug: "5d-cost-estimation", description: "Model-based quantity take-offs and cost estimation for accurate budgeting and cost control." },
    { title: "Prefabrication Support", description: "Detailed models for off-site fabrication and modular construction that reduce waste and accelerate timelines." },
  ],
  operations: [
    { title: "Scan-to-BIM", slug: "scan-to-bim", description: "Laser scanning and point cloud processing to create accurate as-built models of existing structures." },
    { title: "Digital Twins", slug: "digital-twins", description: "Connected models linked to live building systems for monitoring, analytics and predictive maintenance." },
    { title: "Facility Management BIM", slug: "facility-management", description: "FM-ready models and data integration for efficient building operations and maintenance." },
    { title: "As-Built Modelling", description: "As-built models reflecting actual field conditions and modifications." },
    { title: "COBie Data Delivery", description: "COBie data preparation for seamless handover to facility management teams." },
    { title: "BIM Power BI Dashboards", description: "Dashboards connecting BIM data with Power BI for facility analytics and data-driven decisions." },
  ],
  staffing: [
    { title: "Staffing Solutions", description: "Highly skilled and experienced BIM experts for small, medium and large-scale projects globally." },
    { title: "Flexible Scaling", description: "Scale internal teams instantly with professional resources to meet fluctuating workloads." },
    { title: "Task-Specific Resources", description: "Professionals matched to your specific project needs for timely, high-quality delivery." },
    { title: "Quick Turnaround", description: "Minimal onboarding time with professionals who align with your company standards." },
    { title: "Suitable Infrastructure", description: "Robust infrastructure support for remote work at a profitable scale." },
    { title: "Planned Back-ups", description: "Quick replacements and planned back-ups so deadlines are never compromised by manpower issues." },
    { title: "Outsourcing Experts", description: "A talented pool of BIM professionals to help you build and scale your business." },
  ],
};
