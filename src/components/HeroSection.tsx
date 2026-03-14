import { motion } from "framer-motion";
import heroImg from "@/assets/hero-structure.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end pt-20">
      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-end">
          {/* Image */}
          <div className="md:col-span-8 overflow-hidden">
            <motion.img
              src={heroImg}
              alt="Steel structural joint — precision engineering"
              className="w-full h-[50vh] md:h-[75vh] object-cover grayscale"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0 0 0 0)" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            />
          </div>

          {/* Vertical text + headline */}
          <div className="md:col-span-4 flex flex-col justify-between h-full gap-8">
            <div className="hidden md:flex items-start gap-4">
              <span className="text-accent font-mono text-sm tabular">IIES / 2024</span>
            </div>

            <div>
              <motion.h1
                className="text-display text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-6"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
              >
                Engineering the UK's Critical Infrastructure.
              </motion.h1>

              <motion.p
                className="text-body text-muted-foreground text-base md:text-lg max-w-[50ch] mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Infrastructure & Integrated Engineering Services. Delivering structural integrity 
                across transport, energy, water and building sectors since 2002.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <motion.a
                  href="#services"
                  whileTap={{ x: 2, y: 2 }}
                  className="inline-block px-8 py-4 bg-foreground text-background border-2 border-foreground hover:bg-accent hover:border-accent transition-colors duration-200 uppercase tracking-widest font-bold text-sm text-center shadow-brutal"
                >
                  Our Services
                </motion.a>
                <motion.a
                  href="#projects"
                  whileTap={{ x: 2, y: 2 }}
                  className="inline-block px-8 py-4 bg-transparent text-foreground border-2 border-foreground hover:bg-foreground hover:text-background transition-colors duration-200 uppercase tracking-widest font-bold text-sm text-center"
                >
                  View Projects
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
