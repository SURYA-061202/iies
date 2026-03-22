import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const accreditations = [
  { value: "ISO 9001", label: "Quality Management" },
  { value: "ISO 19650", label: "Information Management" },
  { value: "BIM Level 2", label: "BIM Maturity" },
];

interface AboutSectionProps {
  isHome?: boolean;
}

const AboutSection = ({ isHome }: AboutSectionProps) => {
  return (
    <section id="about" className="py-16 md:py-36 bg-background">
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
              <div className="w-12 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-black tracking-[0.4em] uppercase">Engineering Roots</span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-black leading-[0.9] tracking-tighter mb-10 text-foreground uppercase">
              Information <br /> <span className="text-muted-foreground/30">Managers</span> <br /> with Vision.
            </h2>

            {/* Accreditations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/20 border border-border/10 mb-10">
              {accreditations.map((item, i) => (
                <motion.div
                  key={item.value}
                  className="p-6 bg-background hover:bg-secondary transition-all duration-300 group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                >
                  <span className="font-heading text-sm font-bold block tracking-tight text-foreground group-hover:text-accent transition-colors">{item.value}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground opacity-60">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center relative p-8 md:p-10 lg:p-16 border border-border/10 bg-secondary/10 overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >

            <p className="text-xl md:text-2xl leading-[1.3] mb-10 font-medium tracking-tight text-foreground">
              IIES is a specialized BIM and Digital Engineering consultancy delivering
              <span className="text-accent"> high-precision</span> information architectures for global tier-1 infrastructure.
            </p>
            <p className="text-[13px] uppercase font-black tracking-[0.1em] leading-relaxed mb-12 max-w-2xl text-muted-foreground opacity-70">
              We move beyond generic 3D modelling by integrating deep structural knowledge with
              advanced data schemas. Our methodologies ensure ISO 19650 compliance while
              driving quantifiable efficiency across the design-to-delivery pipeline.
            </p>

            {/* Quote */}
            <div className="border-l-2 border-accent p-6 md:p-10 bg-background/40 backdrop-blur-sm">
              <p className="text-lg leading-relaxed mb-6 font-medium text-foreground tracking-tight">
                "IIES redefined the information flow on our largest capital projects.
                Their data-first approach eliminated the typical coordination friction
                and secured our handover success."
              </p>
              <footer className="flex items-center gap-4">
                <span className="h-px w-8 bg-accent/40" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-60">
                  Head of Infrastructure Delivery, Major Global Infrastructure Project
                </span>
              </footer>
            </div>
            {isHome && (
              <div className="mt-12">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-5 px-12 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 group shadow-xl"
                >
                  Explore Vision
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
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
