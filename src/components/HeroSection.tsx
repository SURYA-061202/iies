import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import wavyMesh from "@/assets/wavy_bim_mesh.png";

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-[750px] flex flex-col bg-foreground overflow-hidden">
      {/* Background with Grid Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={wavyMesh}
          alt="BIM Digital Twin Mesh"
          className="w-full h-full object-cover opacity-30"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }} />
        
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/60 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,128,0,0.04)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-foreground to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-24 bg-black">
        <div className="container-wide w-full bg-black">
          <div className="max-w-[800px]">
            <motion.div
              className="flex items-center gap-4 mb-10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}>
              
              <div className="h-[2px] w-12 bg-accent shadow-[0_0_15px_rgba(255,128,0,0.5)]" />
              <span className="text-accent text-[11px] font-bold tracking-[0.4em] uppercase">
                3D BIM Modelling Specialists
              </span>
            </motion.div>

            <motion.h1
              className="font-heading text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-bold text-primary-foreground leading-[0.95] tracking-tighter mb-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              
              Structural. MEP. <br />
              Architectural. <br />
              <span className="text-accent">Modelled.</span>
            </motion.h1>

            <motion.p
              className="text-primary-foreground/60 text-lg md:text-xl leading-relaxed max-w-[50ch] mb-12 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}>
              
              LOD-compliant 3D BIM models for structural, MEP and architectural
              disciplines — from conceptual massing through to as-built
              asset handover across complex infrastructure projects.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}>
              
              <Link
                to="/services"
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-accent text-accent-foreground font-bold text-[12px] uppercase tracking-widest hover:bg-primary-foreground hover:text-foreground transition-all duration-500 overflow-hidden shadow-2xl shadow-accent/20">
                
                <span className="relative z-10">Initialize Project</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 border border-primary-foreground/20 bg-primary-foreground/5 backdrop-blur-sm text-primary-foreground text-[12px] font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-all duration-500">
                
                Portfolio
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
          
          <ChevronDown className="w-5 h-5 text-primary-foreground/40" />
        </motion.div>
      </motion.div>
    </section>);

};

export default HeroSection;