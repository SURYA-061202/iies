import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-structure.jpg";

const announcements = [
  { tag: "ISO 19650", text: "Certified BIM information management across all projects" },
  { tag: "Digital Twin", text: "New digital twin capability for operational assets" },
  { tag: "Award", text: "BIM Project of the Year — NEC Infrastructure Awards 2025" },
];

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-[700px] max-h-[1100px] flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={heroImg}
          alt="BIM model coordination for UK infrastructure"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-foreground/20" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-24">
        <div className="container-wide w-full">
          <div className="max-w-[680px]">
            <motion.div
              className="flex items-center gap-3 mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[13px] font-medium tracking-widest uppercase">
                BIM & Digital Engineering
              </span>
            </motion.div>

            <motion.h1
              className="font-heading text-[2.75rem] md:text-[3.75rem] lg:text-[4.5rem] font-bold text-primary-foreground leading-[1.05] tracking-tight text-balance mb-7"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              LOD-compliant 3D modelling for complex infrastructure
            </motion.h1>

            <motion.p
              className="text-primary-foreground/70 text-lg md:text-xl leading-relaxed max-w-[48ch] mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Accurate BIM models from LOD 100 to LOD 500 across every RIBA stage — 
              3D coordination, digital twins and data-rich deliverables for UK infrastructure.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold text-sm hover:bg-background hover:text-foreground transition-all duration-300 group"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary-foreground/25 text-primary-foreground text-sm font-semibold hover:border-accent hover:text-accent transition-all duration-300"
              >
                View Projects
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom announcement ticker */}
      <motion.div
        className="relative z-10 border-t border-primary-foreground/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-primary-foreground/10">
            {announcements.map((item, i) => (
              <a
                key={i}
                href="#"
                className="group flex items-start gap-4 py-5 md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <span className="shrink-0 text-[10px] font-bold tracking-widest uppercase text-accent mt-0.5">
                  {item.tag}
                </span>
                <span className="text-primary-foreground/60 text-sm leading-snug group-hover:text-primary-foreground transition-colors">
                  {item.text}
                </span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-primary-foreground/40" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
