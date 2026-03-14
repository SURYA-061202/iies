import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";
import waterImg from "@/assets/project-water.jpg";

const sectors = [
  { num: "01", title: "Transport", desc: "Highways, rail, bridges and tunnels", img: transportImg },
  { num: "02", title: "Energy", desc: "Power generation and distribution", img: energyImg },
  { num: "03", title: "Buildings", desc: "Commercial and residential structures", img: buildingsImg },
  { num: "04", title: "Water", desc: "Treatment, supply and drainage", img: waterImg },
];

const SectorsSection = () => {
  return (
    <section id="sectors" className="py-[15vh] md:py-[20vh]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent font-mono text-sm uppercase tracking-widest">Sectors</span>
          <h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-black text-foreground mt-4">
            Specialist Capability<br />Across Core Sectors.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-foreground/10">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.num}
              className="group relative border-r border-b border-foreground/10 overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="aspect-square relative">
                <img
                  src={sector.img}
                  alt={sector.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-0 group-hover:opacity-20 transition-opacity duration-400"
                />
                <div className="relative p-8 md:p-12 flex flex-col justify-between h-full">
                  <span className="text-accent font-mono text-sm">{sector.num} //</span>
                  <div>
                    <h3 className="text-display text-3xl md:text-4xl font-bold group-hover:text-accent transition-colors duration-300">
                      {sector.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2">{sector.desc}</p>
                  </div>
                  <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-8 h-8 text-accent" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectorsSection;
