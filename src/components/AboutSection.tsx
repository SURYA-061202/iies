import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const accreditations = [
  { value: "ISO 9001", label: "Quality Management" },
  { value: "ISO 19650", label: "Information Management" },
  { value: "BIM Level 2", label: "BIM Maturity" },
  { value: "Achilles UVDB", label: "Supply Chain Verification" },
];

interface AboutSectionProps {
  isHome?: boolean;
}

const AboutSection = ({ isHome }: AboutSectionProps) => {
  return (
    <section id="about" className={`py-24 md:py-36 ${isHome ? "bg-foreground" : ""}`}>
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left column */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-[1px] bg-accent/40" />
              <span className="text-accent text-[11px] font-black tracking-[0.3em] uppercase">Engineering Roots</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[0.95] tracking-tighter mb-10">
              Information <br /> Managers with <br /> <span className="text-accent drop-shadow-[0_0_10px_rgba(255,128,0,0.3)]">Vision.</span>
            </h2>

            {/* Accreditations badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {accreditations.map((item, i) => (
                <motion.div
                  key={item.value}
                  className="bg-primary-foreground/5 border border-primary-foreground/10 p-4 transition-all duration-300 hover:border-accent/40 group/badge relative overflow-hidden"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                >
                  <div className="absolute top-0 right-0 w-12 h-12 bg-[hsl(var(--accent-cyan))/0.05] blur-xl opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300" />
                  <span className="font-heading text-sm font-bold text-primary-foreground block tracking-tight relative z-10">{item.value}</span>
                  <span className="text-[10px] text-primary-foreground/40 uppercase tracking-widest font-black opacity-60 relative z-10">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center relative p-8 lg:p-12 bg-primary-foreground/5 border border-primary-foreground/10 shadow-sm overflow-hidden group/card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[hsl(var(--accent-cyan))/0.02] blur-[100px] pointer-events-none" />
            <div className="absolute top-0 right-0 p-4 text-[60px] font-black text-primary-foreground/[0.03] select-none leading-none group-hover:text-accent/[0.05] transition-colors duration-500">
              IIES
            </div>

            <p className="text-primary-foreground text-xl md:text-2xl leading-[1.4] mb-8 font-medium tracking-tight">
              IIES is a specialized BIM and Digital Engineering consultancy delivering
              high-precision information architectures for global tier-1 infrastructure.
            </p>
            <p className="text-primary-foreground/50 text-base leading-relaxed mb-12 max-w-2xl">
              We move beyond generic 3D modelling by integrating deep structural knowledge with
              advanced data schemas. Our methodologies ensure ISO 19650 compliance while
              driving quantifiable efficiency across the design-to-delivery pipeline.
            </p>

            {/* Premium Quote Overlay */}
            <div className="bg-foreground/80 backdrop-blur-sm border-l-4 border-accent p-8 relative">
              <p className="text-primary-foreground/80 text-lg italic leading-relaxed mb-4 font-medium">
                "IIES redefined the information flow on our largest capital projects.
                Their data-first approach eliminated the typical coordination friction
                and secured our handover success."
              </p>
              <footer className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-accent opacity-40" />
                <span className="text-[11px] font-black uppercase tracking-widest text-primary-foreground/40">
                  Head of Infrastructure Delivery, Major UK Rail Project
                </span>
              </footer>
            </div>
            {isHome && (
              <div className="mt-10">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-bold text-[11px] uppercase tracking-widest hover:shadow-xl transition-all duration-300"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
