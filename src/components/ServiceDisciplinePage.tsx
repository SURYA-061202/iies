import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import type { Discipline } from "@/data/servicesData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const textRevealVariants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

interface Props {
  discipline: Discipline;
  otherDisciplines: Discipline[];
}

export default function ServiceDisciplinePage({ discipline, otherDisciplines }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [discipline.id]);

  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 border-b border-border/50">
        <div className="container-wide relative z-10">
          <div className="max-w-4xl">
            <motion.div initial="hidden" animate="visible" variants={containerVariants}>
              <div className="overflow-hidden mb-6">
                <motion.div variants={textRevealVariants} className="flex items-center gap-3">
                  <span className="w-12 h-[2px] bg-accent" />
                  <span className="text-accent text-[13px] font-black uppercase tracking-[0.5em]">
                    3D Modelling
                  </span>
                </motion.div>
              </div>

              <div className="overflow-hidden mb-8">
                <motion.h1
                  variants={textRevealVariants}
                  className="font-heading text-5xl lg:text-[4.5rem] font-bold tracking-tight leading-[1] uppercase text-foreground"
                >
                  {discipline.label.split(" ")[0]}{" "}
                  <br className="hidden sm:block" />
                  <span className="text-muted-foreground/40">
                    {discipline.label.split(" ").slice(1).join(" ")}
                  </span>
                </motion.h1>
              </div>

              <div className="overflow-hidden">
                <motion.p
                  variants={textRevealVariants}
                  className="text-muted-foreground text-lg lg:text-2xl font-medium leading-relaxed max-w-2xl"
                >
                  {discipline.tagline}
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Background image */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 0.3, x: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 right-[-10%] w-2/3 h-full hidden lg:block pointer-events-none"
        >
          <img
            src={discipline.image}
            className="w-full h-full object-cover grayscale"
            alt={discipline.label}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/40 to-background" />
        </motion.div>
      </section>

      {/* Description + Capabilities */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="container-wide relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left — Description */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-accent text-[13px] font-black uppercase tracking-[0.4em]">
                  Overview
                </span>
              </div>
              <h2 className="font-heading text-4xl lg:text-5xl font-bold text-foreground leading-tight uppercase mb-8">
                What We <span className="text-muted-foreground/40">Deliver</span>
              </h2>
              <p className="text-muted-foreground text-base lg:text-lg leading-relaxed mb-8">
                {discipline.description}
              </p>

              {/* Tools */}
              <div className="flex flex-wrap gap-2">
                {discipline.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 text-[11px] font-bold uppercase tracking-widest border border-border bg-card text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right — Capabilities */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-6 block">
                Capabilities
              </span>
              <div className="space-y-6">
                {discipline.capabilities.map((cap, i) => (
                  <motion.div
                    key={cap}
                    variants={itemVariants}
                    className="flex items-start gap-5 group"
                  >
                    <div className="w-10 h-10 border border-border flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                      <span className="text-accent text-xs font-bold group-hover:text-accent-foreground transition-colors">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="pt-2">
                      <p className="text-foreground text-sm font-semibold leading-relaxed">{cap}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOD Stages */}
      <section className="py-24 lg:py-40 bg-secondary border-y border-border overflow-hidden relative">
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-accent" />
              <span className="text-accent text-[13px] font-black uppercase tracking-[0.4em]">
                Level of Development
              </span>
            </div>
            <h2 className="font-heading text-4xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-foreground">
              LOD <span className="text-muted-foreground/40">Progression</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-border">
            {discipline.lodStages.map((stage, i) => (
              <motion.div
                key={stage.lod}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative p-8 bg-background hover:bg-secondary transition-all duration-500"
              >
                <span className="text-7xl font-black text-foreground/[0.03] absolute top-4 right-4 leading-none select-none group-hover:text-accent/10 transition-colors duration-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10">
                  <span className="text-accent text-[11px] font-black tracking-[0.3em] uppercase block mb-2">
                    {stage.lod}
                  </span>
                  <h4 className="font-heading text-lg font-bold uppercase tracking-tight mb-4 text-foreground">
                    {stage.phase}
                  </h4>
                  <p className="text-muted-foreground text-[13px] leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Disciplines CTA */}
      <section className="py-24 lg:py-32 overflow-hidden relative">
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-accent text-[13px] font-black uppercase tracking-[0.4em] block mb-4">
              Explore More
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold uppercase tracking-tight text-foreground">
              Other <span className="text-muted-foreground/40">Disciplines</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border max-w-4xl mx-auto">
            {otherDisciplines.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link
                  to={`/services/${d.id}`}
                  className="group relative block h-[320px] overflow-hidden bg-background"
                >
                  <div className="absolute inset-0">
                    <img
                      src={d.image}
                      alt={d.label}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/10 to-background/80 group-hover:to-background/70 transition-all duration-500" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">{d.label}</h3>
                    <p className="text-muted-foreground text-[13px] leading-relaxed mb-4">{d.tagline}</p>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground group-hover:text-accent transition-colors flex items-center gap-2">
                      Explore
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Back to services */}
          <div className="text-center mt-16">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground hover:text-accent transition-colors group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              All Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
