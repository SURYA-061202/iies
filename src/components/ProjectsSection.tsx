import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "@/data/projectsData";

const filters = [
  { id: "all", label: "All Projects" },
  { id: "india", label: "India" },
  { id: "international", label: "International" },
] as const;

interface ProjectsSectionProps {
  isHome?: boolean;
}

const ProjectsSection = ({ isHome }: ProjectsSectionProps) => {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const displayProjects = isHome
    ? projects.slice(0, 2)
    : projects.filter((p) => filter === "all" || (filter === "international") === !!p.international);

  return (
    <section id="projects" className={isHome ? "py-24 md:py-36 border-t border-border/10 bg-background" : "pt-8 pb-16 md:pt-12 md:pb-20 bg-background"}>
      <div className="container-wide">
        <motion.div
          className={isHome ? "mb-16 md:mb-24" : "mb-10 md:mb-12"}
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

        {!isHome &&
        <div className="flex flex-wrap gap-px bg-border/20 border border-border/10 mb-8 overflow-hidden">
            {filters.map((f) =>
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`flex-1 min-w-[160px] px-8 py-5 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-700 ${filter === f.id ?
            "bg-accent text-accent-foreground" :
            "bg-background text-muted-foreground hover:bg-secondary/50 hover:text-foreground"}`
            }>
                {f.label}
              </button>
          )}
          </div>
        }

        <div className="grid grid-cols-1 gap-6 md:gap-8">
          {displayProjects.map((project, i) =>
          <motion.div
            key={project.slug}
            className="group bg-background border border-border/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}>
            <Link
            to={`/projects/${project.slug}`}
            className="group grid grid-cols-1 xl:grid-cols-12 bg-background hover:bg-secondary/10 transition-all duration-700 cursor-pointer overflow-hidden">

              {/* Image: always landscape. Stacked below xl, beside the text from xl up */}
              <div className="xl:col-span-7 relative overflow-hidden">
                <div className="relative aspect-[16/9] xl:aspect-auto xl:h-full xl:min-h-[420px]">
                  <img
                  src={project.cover}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                
                  <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-40" />
                  <div className="absolute top-8 left-8">
                    <span className="px-5 py-2 bg-accent text-accent-foreground text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl">
                      {project.sector}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="xl:col-span-5 p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-10 mb-5">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] mb-2 text-muted-foreground opacity-60">Location</span>
                    <span className="text-xs font-black tracking-widest text-foreground uppercase">{project.location}</span>
                  </div>
                  <div className="w-px h-10 bg-border/40" />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] mb-2 text-muted-foreground opacity-60">Discipline</span>
                    <span className="text-xs font-black tracking-widest text-foreground uppercase">{project.discipline}</span>
                  </div>
                </div>

                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl font-black leading-none mb-4 tracking-tighter text-foreground group-hover:text-accent transition-all duration-500 uppercase">
                  {project.title}
                </h3>

                <p className="text-[14px] leading-relaxed mb-6 font-medium text-muted-foreground max-w-xl">
                  {project.description}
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

                <span className="mt-6 inline-flex items-center gap-4 text-accent text-[11px] font-black uppercase tracking-[0.3em] group-hover:text-foreground transition-colors">
                  {project.images.length > 0 ? `View Gallery · ${project.images.length} Images` : "View Project"}
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </div>
            </Link>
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
