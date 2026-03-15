import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
    services: ["BIM Coordination", "4D Sequencing", "Clash Detection"],
  },
  {
    img: energyImg,
    sector: "Energy",
    title: "Hinkley Point C — Digital Twin",
    scope: "Federated Revit model & COBie data delivery for turbine hall MEP systems",
    value: "£180M",
    services: ["Digital Twin", "COBie", "Federation"],
  },
  {
    img: buildingsImg,
    sector: "Buildings",
    title: "Manchester Civic Quarter Hub",
    scope: "Full lifecycle BIM from Stage 2 concept through to Stage 5 asset handover",
    value: "£95M",
    services: ["BIM Management", "3D Modelling", "Handover"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-36 bg-secondary">
      <div className="container-wide">
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-[13px] font-medium tracking-widest uppercase">Projects</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-foreground leading-[1.1] text-balance">
              Recent BIM deliveries
            </h2>
            <a href="#contact" className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:underline underline-offset-4 group shrink-0">
              Discuss your project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        <div className="space-y-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-background overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Image */}
              <div className="lg:col-span-5 overflow-hidden relative">
                <div className="aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/0 transition-colors duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 p-8 md:p-10 lg:p-14 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-accent text-[11px] font-bold tracking-widest uppercase">{project.sector}</span>
                  <span className="text-border">|</span>
                  <span className="text-muted-foreground text-sm font-heading font-medium">{project.value}</span>
                </div>

                <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-300 mb-3">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-lg">
                  {project.scope}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.services.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[11px] font-medium text-muted-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
