export interface ProjectImage {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  sector: string;
  location: string;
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
    slug: "infrastructure-engineering-projects",
    title: "Infrastructure & Engineering Projects",
    sector: "Industrial",
    location: "India",
    discipline: "MEP & Landscape",
    description:
      "Mechanical, Electrical, Plumbing and Landscape design integration, delivering complete technical drawings and coordinated architectural layouts.",
    services: ["MEP Modelling", "Landscape Design", "Technical Drawings"],
    cover: "/projects/infrastructure/kec-project-mep.png",
    images: [
      img("infrastructure", "kec-project-mep.png", "KEC Project — MEP Model"),
      img("infrastructure", "multi-product-facility-lote.png", "Multi-Product Facility, Lote, Maharashtra"),
      img("infrastructure", "mission-road-cascadia-mep.png", "Mission Road (Cascadia) — MEP Model"),
      img("infrastructure", "mep-services-layout.png", "MEP Services Layout"),
      img("infrastructure", "landscape-design-01.png", "Landscape Design — Layout 01"),
      img("infrastructure", "landscape-design-02.png", "Landscape Design — Layout 02"),
      img("infrastructure", "landscape-design-03.png", "Landscape Design — Layout 03"),
      img("infrastructure", "landscape-design-04.png", "Landscape Design — Layout 04"),
    ],
  },
];

export const getProjectBySlug = (slug?: string) => projects.find((p) => p.slug === slug);
