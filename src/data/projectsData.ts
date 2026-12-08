export interface ProjectImage {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  sector: string;
  location: string;
  international?: boolean;
  discipline: string;
  description: string;
  services: string[];
  cover: string;
  images: ProjectImage[];
}

const img = (folder: string, file: string, caption: string): ProjectImage => ({
  src: `/projects/${folder}/${file}`,
  caption,
});

// Caption shown for an image: its file name without the extension or a trailing copy number.
// "ITITES" stands for IT/ITES, since "/" is not allowed in a file name.
const captionFromFile = (file: string) =>
  file
    .replace(/\.[^.]+$/, "")
    .replace(/\s*\d+$/, "")
    .replace("ITITES", "IT/ITES");

export const projects: Project[] = [
  {
    slug: "bangalore-projects",
    title: "Bangalore Residential Developments",
    sector: "Buildings",
    location: "Bangalore, India",
    discipline: "Residential",
    description:
      "Premium residential developments in Bangalore's prime zones, designed with modern architectural aesthetics and BIM structural coordination.",
    services: ["Architectural Modelling", "Structural Coordination", "Visualisation"],
    cover: "/projects/bangalore/mission-road-elevation-dusk.jpg",
    images: [
      img("bangalore", "mission-road-elevation-dusk.jpg", "Mission Road — Elevation at Dusk"),
      img("bangalore", "mission-road-pool-deck-dusk.jpg", "Mission Road — Infinity Pool Deck"),
      img("bangalore", "mission-road-aerial-dawn.jpg", "Mission Road — Aerial View at Dawn"),
      img("bangalore", "mission-road-elevation-afternoon.jpg", "Mission Road — Late Afternoon Elevation"),
      img("bangalore", "thanisandra-building-elevation.webp", "Thanisandra — Building Elevation"),
      img("bangalore", "thanisandra-top-pool-view.webp", "Thanisandra — Rooftop Pool View"),
      img("bangalore", "thanisandra-clubhouse-front.webp", "Thanisandra — Clubhouse Front"),
      img("bangalore", "thanisandra-lobby.webp", "Thanisandra — Lobby"),
    ],
  },
  {
    slug: "chennai-projects",
    title: "Chennai Residential Developments",
    sector: "Buildings",
    location: "Chennai, India",
    discipline: "Residential",
    description:
      "Premium residential developments in Chennai's prime hubs, focusing on sustainable architectural design and luxury community living.",
    services: ["Architectural Modelling", "Amenity Design", "Visualisation"],
    cover: "/projects/chennai/serene-springs-infinity-pathway.webp",
    images: [
      img("chennai", "serene-springs-infinity-pathway.webp", "Serene Springs — Infinity Pathway"),
      img("chennai", "serene-springs-multipurpose-hall.webp", "Serene Springs — Multipurpose Hall"),
      img("chennai", "serene-springs-table-top-games.webp", "Serene Springs — Table Top Games"),
      img("chennai", "serene-springs-indoor-gym.webp", "Serene Springs — Indoor Gym"),
      img("chennai", "verde-vista-aerial-view.jpg", "Verde Vista, Padur — Aerial View"),
      img("chennai", "verde-vista-top-pool.jpg", "Verde Vista, Padur — Rooftop Pool"),
      img("chennai", "verde-vista-entrance.jpg", "Verde Vista, Padur — Entrance"),
      img("chennai", "verde-vista-side-elevation.jpg", "Verde Vista, Padur — Side Elevation"),
    ],
  },
  {
    slug: "chennai-commercial-development",
    title: "Chennai Commercial Development",
    sector: "Commercial",
    location: "Thoraipakkam, Chennai",
    discipline: "Commercial",
    description:
      "A commercial development at Thoraipakkam, in Chennai's IT corridor, with IT/ITES office space, commercial office space and a retail mall.",
    services: ["Commercial Development"],
    cover: encodeURI("/projects/commercial/Chennai Commercial.png"),
    images: [
      "ITITES Office Space.png",
      "ITITES Office Space 2.png",
      "ITITES Office Space 3.png",
      "Commercial Office Space.png",
      "Retail Mall.png",
    ].map((file) => img("commercial", encodeURI(file), captionFromFile(file))),
  },
  {
    slug: "infrastructure-engineering-projects",
    title: "Infrastructure & Engineering Projects",
    sector: "Industrial",
    location: "India",
    discipline: "MEP & Landscape",
    description:
      "Mechanical, Electrical, Plumbing and Landscape design integration, delivering complete technical drawings and coordinated architectural layouts.",
    services: ["MEP Modelling", "Landscape Design", "Technical Drawings"],
    cover: "/projects/infrastructure/industrial-campus-mep.png",
    images: [
      img("infrastructure", "industrial-campus-mep.png", "Multi-Tower Campus — MEP Model"),
      img("infrastructure", "multi-product-facility-lote.png", "Multi-Product Facility, Lote, Maharashtra"),
      img("infrastructure", "mission-road-cascadia-mep.png", "Mission Road (Cascadia) — MEP Model"),
      img("infrastructure", "mep-services-layout.png", "MEP Services Layout"),
      img("infrastructure", "landscape-design-01.png", "Landscape Design — Layout 01"),
      img("infrastructure", "landscape-design-02.png", "Landscape Design — Layout 02"),
      img("infrastructure", "landscape-design-03.png", "Landscape Design — Layout 03"),
      img("infrastructure", "landscape-design-04.png", "Landscape Design — Layout 04"),
    ],
  },
  {
    slug: "bangalore-high-rise-mep",
    title: "Bangalore High-Rise Luxury Tower",
    sector: "Buildings",
    location: "Bangalore, India",
    discipline: "MEP BIM",
    description:
      "Precise MEP BIM coordination for a premium 30+ storey residential building, ensuring efficient service routing and clash-free design.",
    services: ["MEP Modelling", "BIM Coordination", "Clash Detection"],
    cover: "/projects/high-rise-tower/aerial-view.jpg",
    images: [
      img("high-rise-tower", "aerial-view.jpg", "Luxury Tower — Aerial View"),
      img("high-rise-tower", "mep-model.jpg", "Tower MEP Model"),
    ],
  },
  {
    slug: "chennai-gated-community-bim",
    title: "Chennai Gated Community",
    sector: "Buildings",
    location: "Chennai, India",
    discipline: "BIM & Quantification",
    description:
      "Integrated BIM modelling and quantification for a multi-tower apartment cluster with centralised utility integration.",
    services: ["BIM Modelling", "BIM Quantification", "Utility Integration"],
    cover: "/projects/gated-community/aerial-view.jpg",
    images: [
      img("gated-community", "aerial-view.jpg", "Gated Community — Aerial View"),
      img("gated-community", "mep-model.jpg", "Apartment Cluster MEP Model"),
      img("gated-community", "utility-model.jpg", "Centralised Utility Model"),
    ],
  },
  {
    slug: "mumbai-lod-400-coordination",
    title: "Mumbai LOD 400 Coordination",
    sector: "Buildings",
    location: "Mumbai, India",
    discipline: "LOD 400",
    description:
      "Revit-based BIM with accurate rebar detailing, LOD 400 detailing and quantity extraction to support efficient planning and procurement.",
    services: ["LOD 400 Modelling", "Rebar Detailing", "Quantity Take-off"],
    cover: "/projects/lod-400-coordination/tower-elevation.jpg",
    images: [
      img("lod-400-coordination", "tower-elevation.jpg", "Residential Tower Elevation"),
      img("lod-400-coordination", "development-aerial.jpg", "Development Aerial View"),
      img("lod-400-coordination", "services-coordination.jpg", "Services Coordination Model"),
    ],
  },
  {
    slug: "formwork-rebar-modelling",
    title: "Large-Scale Formwork & Rebar Modelling",
    sector: "Buildings",
    location: "India",
    discipline: "LOD 400",
    description:
      "Rapid LOD 400 modelling of formwork and reinforcement for large-scale, multi-tower projects.",
    services: ["LOD 400 Modelling", "Formwork", "Rebar"],
    cover: "/projects/formwork-rebar/township-model.jpg",
    images: [
      img("formwork-rebar", "township-model.jpg", "Multi-Tower Township Model"),
      img("formwork-rebar", "structural-frame.jpg", "Structural Frame Model"),
      img("formwork-rebar", "tower-model.jpg", "Tower Detailing Model"),
      img("formwork-rebar", "floor-plate-model.jpg", "Floor Plate Model"),
    ],
  },
  {
    slug: "doha-school-landscape",
    title: "Doha School Masterplan Landscape",
    sector: "Landscape",
    location: "Doha, Qatar",
    international: true,
    discipline: "LOD 300 – 350",
    description:
      "Landscape modelling at LOD 300 and 350 for a Design & Build contractor on a six-school masterplan, coordinated with architectural, structural and MEP models and supported with general arrangement drawings and landscape documentation.",
    services: ["Landscape Modelling", "BIM Coordination", "Drawing Production"],
    cover: "/projects/doha-landscape/campus-view.jpg",
    images: [
      img("doha-landscape", "campus-view.jpg", "School Campus View"),
      img("doha-landscape", "courtyard.jpg", "Landscaped Courtyard"),
    ],
  },
  {
    slug: "riyadh-high-rise-mep-boq",
    title: "Riyadh High-Rise MEP BOQ",
    sector: "Buildings",
    location: "Riyadh, Saudi Arabia",
    international: true,
    discipline: "MEP BOQ",
    description:
      "MEP BOQ services for a major high-rise project based on detailed CAD inputs and aligned with Saudi Arabian standards, with quantity take-offs from 2D drawings covering HVAC, plumbing, fire protection and electrical systems.",
    services: ["MEP BOQ", "Quantity Take-off", "Saudi Standards"],
    cover: "/projects/riyadh-high-rise/skyline-view.jpg",
    images: [
      img("riyadh-high-rise", "skyline-view.jpg", "High-Rise Development View"),
    ],
  },
];

export const getProjectBySlug = (slug?: string) => projects.find((p) => p.slug === slug);
