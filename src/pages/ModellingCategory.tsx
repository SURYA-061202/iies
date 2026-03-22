import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { disciplines } from "@/data/servicesData";
import { ArrowRight, Box } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function ModellingCategory() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border/10">
        <div className="container-wide relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6 font-black text-accent uppercase tracking-[0.4em] text-xs">
              <Box className="w-4 h-4" />
              Primary Discipline
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-6xl lg:text-[8rem] font-bold tracking-tight text-foreground uppercase mb-8 leading-[0.85]"
            >
              3D <span className="text-muted-foreground/30">Modelling</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl lg:text-3xl text-muted-foreground font-medium max-w-3xl leading-relaxed"
            >
              LOD-compliant digital assets for structural, MEP, and architectural disciplines — engineered for precision and clash-free delivery.
            </motion.p>
          </motion.div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-2/3 pointer-events-none opacity-20 hidden lg:block">
           <div className="w-full h-full border border-accent/20 rotate-12 flex items-center justify-center">
              <div className="w-4/5 h-4/5 border border-accent/10 -rotate-6" />
           </div>
        </div>
      </section>

      {/* Disciplines Grid */}
      <section className="py-24 lg:py-40 bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-px bg-border/20 border border-border/20 overflow-hidden">
            {disciplines.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative bg-background p-10 lg:p-16 flex flex-col h-[650px] hover:bg-secondary/30 transition-all duration-700"
              >
                <div className="mb-12 relative h-1/2 overflow-hidden border border-border/5">
                   <img 
                    src={d.image} 
                    alt={d.label} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />
                </div>

                <div className="mt-auto">
                  <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
                    Discipline {i + 1}
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold uppercase tracking-tighter text-foreground mb-6 leading-none">
                    {d.label}
                  </h2>
                  <p className="text-muted-foreground text-[11px] uppercase font-black tracking-[0.1em] leading-relaxed mb-8 h-20 opacity-70">
                    {d.tagline}
                  </p>
                  <Link 
                    to={`/services/${d.id}`}
                    className="inline-flex items-center gap-5 text-[10px] font-black uppercase tracking-[0.4em] text-foreground hover:text-accent transition-all group border-b border-border/20 pb-2"
                  >
                    View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-3 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 lg:py-40 bg-secondary/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/[0.02] skew-x-12 translate-x-1/4" />
        <div className="container-wide relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter text-foreground mb-10 leading-[0.9]">
              Precision at <span className="text-muted-foreground/20">Every Stage</span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-16 font-medium tracking-tight">
              Our 3D modelling approach is governed by international LOD standards. We don't just create geometry; we embed technical intelligence into every element, ensuring that your models are construction-ready and future-proof.
            </p>
            <div className="grid sm:grid-cols-3 gap-px bg-border/20 border border-border/20">
               {[
                 { t: "LOD 100-500", d: "Scalable detail levels tailored to project phase requirements." },
                 { t: "CDE Integrated", d: "Seamlessly synchronized with your Common Data Environment." },
                 { t: "Fabrication Ready", d: "High-fidelity modelling suitable for direct manufacture." }
               ].map((item) => (
                 <div key={item.t} className="text-left p-10 bg-background hover:bg-secondary/50 transition-colors group">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-4 group-hover:translate-x-1 transition-transform">{item.t}</h3>
                    <p className="text-[11px] text-muted-foreground leading-relaxed uppercase font-black tracking-[0.1em]">{item.d}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
