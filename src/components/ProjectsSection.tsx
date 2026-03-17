import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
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
    lod: "LOD 400",
    services: ["BIM Coordination", "4D Sequencing", "Clash Detection"],
  },
  {
    img: energyImg,
    sector: "Energy",
    title: "Hinkley Point C — Digital Twin",
    scope: "Federated Revit model & COBie data delivery for turbine hall MEP systems",
    value: "£180M",
    lod: "LOD 500",
    services: ["Digital Twin", "COBie", "Federation"],
  },
  {
    img: buildingsImg,
    sector: "Buildings",
    title: "Manchester Civic Quarter Hub",
    scope: "Full lifecycle BIM from Stage 2 concept through to Stage 5 asset handover",
    value: "£95M",
    lod: "LOD 500",
    services: ["BIM Management", "3D Modelling", "Handover"],
  },
];

interface ProjectsSectionProps {
  isHome?: boolean;
}

const ProjectsSection = ({ isHome }: ProjectsSectionProps) => {
  const displayProjects = isHome ? projects.slice(0, 2) : projects;

  return (
    <section id="projects" className="py-24 md:py-36 bg-foreground border-t border-primary-foreground/10">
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
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-primary-foreground leading-[1.1] text-balance">
              Recent BIM deliveries
            </h2>
            <Link to="/contact" className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:underline underline-offset-4 group shrink-0">
              Discuss your project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {displayProjects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-foreground border border-primary-foreground/10 shadow-xl hover:shadow-2xl hover:border-accent/40 transition-all duration-500 cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Image with technical overlay */}
              <div className="lg:col-span-5 relative overflow-hidden">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover img-zoom grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-foreground via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent text-accent-foreground text-[9px] font-black uppercase tracking-widest shadow-lg">
                      {project.sector}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 p-10 lg:p-16 flex flex-col justify-center relative bg-foreground/50 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--accent-cyan))/0.03] blur-[60px] rounded-full group-hover:bg-[hsl(var(--accent-cyan))/0.1] transition-all duration-700 pointer-events-none" />

                <div className="flex items-center gap-6 mb-6 relative z-10">
                  <div className="flex flex-col">
                    <span className="text-primary-foreground/40 text-[10px] font-bold uppercase tracking-widest mb-1 opacity-60">Asset Value</span>
                    <span className="text-primary-foreground text-sm font-bold tracking-tight">{project.value}</span>
                  </div>
                  <div className="w-[1px] h-8 bg-primary-foreground/10" />
                  <div className="flex flex-col">
                    <span className="text-primary-foreground/40 text-[10px] font-bold uppercase tracking-widest mb-1 opacity-60">BIM Scope</span>
                    <span className="text-primary-foreground text-sm font-bold tracking-tight">{project.lod || "LOD 500"}</span>
                  </div>
                </div>

                <h3 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground leading-[1] mb-6 tracking-tighter relative z-10 group-hover:text-accent group-hover:drop-shadow-[0_0_8px_rgba(255,128,0,0.3)] transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-primary-foreground/50 text-base leading-relaxed mb-10 font-medium relative z-10">
                  {project.scope}
                </p>

                <div className="flex flex-wrap gap-2 relative z-10">
                  {project.services.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-primary-foreground/40 border border-primary-foreground/10 bg-primary-foreground/5 group-hover:border-accent/40 group-hover:text-accent transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 relative z-10">
                  <ArrowRight className="w-6 h-6 text-accent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {isHome && (
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-accent-foreground font-bold text-[12px] uppercase tracking-widest hover:bg-primary-foreground hover:text-foreground transition-all duration-500 shadow-xl"
            >
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
