import { motion } from "framer-motion";
import heroImg from "@/assets/hero-structure.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-end pt-24 pb-12 md:pb-20">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Digital engineering — BIM model coordination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85 md:bg-background/80" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-12">
        <div className="max-w-3xl">
          <motion.p
            className="text-accent text-sm font-medium tracking-wide mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            BIM & Digital Engineering Consultancy
          </motion.p>

          <motion.h1
            className="text-display text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] font-black text-foreground mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          >
            We bring clarity to complex infrastructure through BIM.
          </motion.h1>

          <motion.p
            className="text-body text-muted-foreground text-lg md:text-xl max-w-[52ch] mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            3D coordination, digital twins and information management 
            for the UK's most demanding transport, energy and building programmes.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <a
              href="#services"
              className="inline-block px-7 py-3.5 bg-foreground text-background hover:bg-accent transition-colors duration-200 font-semibold text-sm text-center"
            >
              Explore Our BIM Services
            </a>
            <a
              href="#projects"
              className="inline-block px-7 py-3.5 border border-foreground/20 text-foreground hover:border-accent hover:text-accent transition-colors duration-200 font-semibold text-sm text-center"
            >
              View Projects
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
