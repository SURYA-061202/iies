import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
  const Icon = discipline.icon;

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
          animate={{ opacity: 0.4, x: 0 }}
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
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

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
                <Icon className="w-5 h-5 text-accent" />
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
                    <div className="w-10 h-10 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                      <CheckCircle2 size={18} className="text-accent group-hover:text-accent-foreground transition-colors" />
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
      <section className="py-24 lg:py-40 bg-foreground text-primary-foreground overflow-hidden relative">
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
            <h2 className="font-heading text-4xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              LOD <span className="text-primary-foreground/30">Progression</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0">
            {discipline.lodStages.map((stage, i) => (
              <motion.div
                key={stage.lod}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative p-8 border border-primary-foreground/10 hover:border-accent/40 hover:bg-primary-foreground/5 transition-all duration-500"
              >
                <span className="text-7xl font-black text-primary-foreground/[0.06] absolute top-4 right-4 leading-none select-none group-hover:text-accent/10 transition-colors duration-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10">
                  <span className="text-accent text-[11px] font-black tracking-[0.3em] uppercase block mb-2">
                    {stage.lod}
                  </span>
                  <h4 className="font-heading text-lg font-bold uppercase tracking-tight mb-4 text-primary-foreground">
                    {stage.phase}
                  </h4>
                  <p className="text-primary-foreground/60 text-[13px] leading-relaxed">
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {otherDisciplines.map((d, i) => {
              const DIcon = d.icon;
              return (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <Link
                    to={`/services/${d.id}`}
                    className="group relative block h-[320px] overflow-hidden rounded-[60px_8px_60px_8px] border border-border/60 hover:border-accent/30 transition-all duration-700"
                  >
                    <div className="absolute inset-0">
                      <img
                        src={d.image}
                        alt={d.label}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/70 group-hover:to-black/60 transition-all duration-500" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-8">
                      <div className="backdrop-blur-2xl bg-white/[0.06] border border-white/10 p-6 rounded-[40px_8px_40px_8px] group-hover:bg-white/[0.1] group-hover:border-white/20 transition-all duration-700">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 rounded-xl bg-accent/20 border border-accent/30 group-hover:bg-accent transition-all duration-500">
                            <DIcon className="w-4 h-4 text-accent group-hover:text-white" />
                          </div>
                          <h3 className="font-heading text-xl font-bold text-white">{d.label}</h3>
                        </div>
                        <p className="text-white/70 text-[13px] leading-relaxed mb-4">{d.tagline}</p>
                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 group-hover:text-accent transition-colors">
                          Explore
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Back to services */}
          <div className="text-center mt-16">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground hover:text-accent transition-colors group"
            >
              <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
              All Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
