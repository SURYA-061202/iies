import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";

const projects = [
{
  img: transportImg,
  sector: "Transport",
  title: "Rail Infrastructure — BIM Coordination",
  scope: "Multi-discipline clash detection & 4D sequencing across a major civils package",
  value: "£420M",
  lod: "LOD 400",
  services: ["BIM Coordination", "4D Sequencing", "Clash Detection"]
},
{
  img: energyImg,
  sector: "Energy",
  title: "Power Generation — Digital Twin",
  scope: "Federated Revit model & COBie data delivery for turbine hall MEP systems",
  value: "£180M",
  lod: "LOD 500",
  services: ["Digital Twin", "COBie", "Federation"]
},
{
  img: buildingsImg,
  sector: "Buildings",
  title: "Civic Quarter — Full Lifecycle BIM",
  scope: "Full lifecycle BIM from Stage 2 concept through to Stage 5 asset handover",
  value: "£95M",
  lod: "LOD 500",
  services: ["Information Management", "3D Modelling", "Handover"]
}];


interface ProjectsSectionProps {
  isHome?: boolean;
}

const ProjectsSection = ({ isHome }: ProjectsSectionProps) => {
  const displayProjects = isHome ? projects.slice(0, 2) : projects;

  return (
    <section id="projects" className="py-24 md:py-36 border-t border-border/10 bg-background">
      <div className="container-wide">
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[2px] bg-accent" />
            <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Projects</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[0.9] tracking-tighter text-balance text-foreground uppercase">
              Recent <span className="text-muted-foreground/30">Deliveries</span>
            </h2>
            <Link to="/contact" className="inline-flex items-center gap-4 text-accent text-[11px] font-black uppercase tracking-[0.3em] hover:text-foreground transition-colors group shrink-0 mb-4">
              Discuss your project
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-px bg-border/20 border border-border/10">
          {displayProjects.map((project, i) =>
          <motion.div
            key={project.title}
            className="group grid grid-cols-1 lg:grid-cols-12 bg-background hover:bg-secondary/10 transition-all duration-700 cursor-pointer overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}>
            
              {/* Image */}
              <div className="lg:col-span-5 relative overflow-hidden">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full">
                  <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                
                  <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-40" />
                  <div className="absolute top-8 left-8">
                    <span className="px-5 py-2 bg-accent text-accent-foreground text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl">
                      {project.sector}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 p-10 lg:p-20 flex flex-col justify-center">
                <div className="flex items-center gap-10 mb-8">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] mb-2 text-muted-foreground opacity-60">Asset Value</span>
                    <span className="text-xs font-black tracking-widest text-foreground uppercase">{project.value}</span>
                  </div>
                  <div className="w-px h-10 bg-border/40" />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] mb-2 text-muted-foreground opacity-60">BIM Scope</span>
                    <span className="text-xs font-black tracking-widest text-foreground uppercase">{project.lod}</span>
                  </div>
                </div>

                <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black leading-none mb-8 tracking-tighter text-foreground group-hover:text-accent transition-all duration-500 uppercase">
                  {project.title}
                </h3>

                <p className="text-[14px] leading-relaxed mb-12 font-medium text-muted-foreground max-w-xl">
                  {project.scope}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.services.map((tag) =>
                <span
                  key={tag}
                  className="px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground border border-border/40 bg-secondary/5 group-hover:border-accent/40 group-hover:text-accent transition-all duration-500">
                      {tag}
                    </span>
                )}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {isHome &&
        <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}>
            <Link
            to="/projects"
            className="inline-flex items-center gap-5 px-14 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group">
              Full Portfolio
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </motion.div>
        }
      </div>
    </section>);
};

export default ProjectsSection;
