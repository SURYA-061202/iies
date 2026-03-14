import { motion } from "framer-motion";
import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";

const projects = [
  {
    img: transportImg,
    sector: "Transport",
    title: "HS2 — BIM Coordination Package",
    scope: "Multi-discipline clash detection & 4D sequencing across 12km civils package",
    value: "£420M",
  },
  {
    img: energyImg,
    sector: "Energy",
    title: "Hinkley Point C — Digital Twin",
    scope: "Federated Revit model & COBie data delivery for turbine hall MEP systems",
    value: "£180M",
  },
  {
    img: buildingsImg,
    sector: "Buildings",
    title: "Manchester Civic Quarter — 3D Model",
    scope: "Full lifecycle BIM from Stage 2 concept through to Stage 5 asset handover",
    value: "£95M",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-28 bg-secondary">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-accent text-sm font-medium tracking-wide mb-3">Selected Projects</p>
          <h2 className="text-display text-3xl md:text-4xl font-black text-foreground">
            Recent BIM deliveries.
          </h2>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group grid grid-cols-1 md:grid-cols-12 gap-0 bg-background cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="md:col-span-4 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-48 md:h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-8 p-6 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-accent text-xs font-medium">{project.sector}</span>
                  <span className="text-muted-foreground text-xs">•</span>
                  <span className="text-muted-foreground text-xs font-mono">{project.value}</span>
                </div>
                <h3 className="text-display text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors duration-200 mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                  {project.scope}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
