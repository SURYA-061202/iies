import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import wavyMesh from "@/assets/wavy_bim_mesh.png";

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-[750px] flex flex-col bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={wavyMesh}
          alt="BIM Digital Twin Mesh"
          className="w-full h-full object-cover opacity-20"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }} />

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-24">
        <div className="container-wide w-full">
          <div className="max-w-[800px]">
            <motion.div
              className="flex items-center gap-4 mb-10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}>

              <div className="h-[2px] w-12 bg-accent" />
              <span className="text-accent text-[11px] font-bold tracking-[0.4em] uppercase">
                3D BIM Modelling Specialists
              </span>
            </motion.div>

            <motion.h1
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-[0.9] tracking-tighter mb-12 uppercase"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}>

              Architectural <br />
              Structural <br />
              MEP <br />
              <span className="text-accent opacity-20">Modelled</span>
            </motion.h1>

            <motion.p
              className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-[60ch] mb-16 font-medium tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}>

              LOD-compliant 3D BIM models for architectural, structural and MEP
              disciplines — from conceptual massing through to as-built
              asset handover across complex infrastructure projects
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}>

              <Link
                to="/services"
                className="group relative inline-flex items-center justify-center gap-5 px-14 py-7 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-2xl">
                <span className="relative z-10">Initialize Programme</span>
                <span className="relative z-10 group-hover:translate-x-2 transition-transform">→</span>
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-5 px-14 py-7 border border-border/10 bg-secondary/5 backdrop-blur-md text-foreground text-[11px] font-black uppercase tracking-[0.4em] hover:border-accent hover:text-accent transition-all duration-500 shadow-xl">
                Asset Portfolio
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <span className="block w-[1px] h-6 bg-muted-foreground/40" />
        </motion.div>
      </motion.div>
    </section>);
};

export default HeroSection;
