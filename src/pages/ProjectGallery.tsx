import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getProjectBySlug, projects } from "@/data/projectsData";

const ProjectGallery = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActive(null);
  }, [slug]);

  const total = project?.images.length ?? 0;
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + total) % total)),
    [total],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  if (!project) {
    return (
      <div className="min-h-screen bg-background pt-24 text-foreground">
        <Header />
        <section className="py-24 md:py-36">
          <div className="container-wide text-center">
            <p className="text-muted-foreground mb-10">Project not found.</p>
            <Link to="/projects" className="text-accent text-[11px] font-black uppercase tracking-[0.3em] hover:text-foreground transition-colors">
              ← Back to Projects
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="min-h-screen bg-background pt-24 text-foreground">
      <Header />

      <section className="pt-8 pb-16 md:pt-12 md:pb-20 bg-background">
        <div className="container-wide">
          <motion.div
            className="mb-10 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <Link
              to="/projects"
              className="inline-flex items-center gap-4 text-muted-foreground text-[11px] font-black uppercase tracking-[0.3em] hover:text-accent transition-colors group mb-8">
              <span className="group-hover:-translate-x-2 transition-transform">←</span>
              All Projects
            </Link>

            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">{project.sector}</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
              <div className="max-w-3xl">
                <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[0.9] tracking-tighter text-balance text-foreground uppercase mb-5">
                  {project.title}
                </h1>
                <p className="text-[14px] leading-relaxed font-medium text-muted-foreground max-w-xl">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center gap-10 shrink-0">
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
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              {project.services.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground border border-border/40 bg-secondary/5">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {total === 0 && (
            <p className="border border-border/20 p-10 text-center text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">
              Project images coming soon
            </p>
          )}

          <div className={total === 0 ? "hidden" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/20 border border-border/10"}>
            {project.images.map((image, i) => (
              <motion.button
                key={image.src}
                type="button"
                onClick={() => setActive(i)}
                className="group relative bg-background overflow-hidden text-left"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1 }}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.caption}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background via-background/70 to-transparent">
                  <span className="block text-[9px] font-black uppercase tracking-[0.3em] text-accent mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block text-[11px] font-black uppercase tracking-[0.15em] text-foreground group-hover:text-accent transition-colors duration-500">
                    {image.caption}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-8 border-t border-border/10 pt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-4 text-accent text-[11px] font-black uppercase tracking-[0.3em] hover:text-foreground transition-colors group">
              Discuss your project
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
            {next && next.slug !== project.slug && (
              <Link
                to={`/projects/${next.slug}`}
                className="inline-flex items-center gap-5 px-14 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group">
                Next Project
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={project.images[active].caption}>
            <div className="flex items-center justify-between px-6 md:px-12 py-6">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={close}
                className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-colors">
                Close ✕
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center px-4 md:px-24 min-h-0">
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-2 md:left-8 z-10 w-12 h-12 flex items-center justify-center border border-border/40 text-foreground hover:border-accent hover:text-accent transition-colors bg-background/60">
                ←
              </button>
              <motion.img
                key={project.images[active].src}
                src={project.images[active].src}
                alt={project.images[active].caption}
                onClick={(e) => e.stopPropagation()}
                className="max-h-full max-w-full object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              />
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-2 md:right-8 z-10 w-12 h-12 flex items-center justify-center border border-border/40 text-foreground hover:border-accent hover:text-accent transition-colors bg-background/60">
                →
              </button>
            </div>

            <p className="px-6 md:px-12 py-6 text-center text-[11px] font-black uppercase tracking-[0.2em] text-foreground">
              {project.images[active].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGallery;
