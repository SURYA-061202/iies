import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";
import waterImg from "@/assets/project-water.jpg";

const sectors = [
  { title: "Transport", desc: "BIM coordination for highways, rail, bridges and tunnel programmes — delivering clash-free models across multi-contractor environments.", img: transportImg },
  { title: "Energy", desc: "Digital twins and 4D BIM for power generation, transmission and renewable energy infrastructure across the UK.", img: energyImg },
  { title: "Buildings", desc: "Full lifecycle BIM from concept design through to COBie handover for commercial, residential and public buildings.", img: buildingsImg },
  { title: "Water", desc: "3D modelling and information management for water treatment, supply networks and flood defence projects.", img: waterImg },
];

const SectorsSection = () => {
  return (
    <section id="sectors" className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6 items-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-accent text-sm font-medium tracking-wide mb-3">Sectors</p>
            <h2 className="text-display text-3xl md:text-4xl font-black text-foreground">
              BIM delivery across the UK's core sectors.
            </h2>
          </div>
          <p className="text-body text-muted-foreground md:text-right max-w-md md:ml-auto">
            We adapt our digital engineering approach to the specific standards and workflows of each sector.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.title}
              className="group relative overflow-hidden cursor-pointer bg-secondary"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="relative aspect-[16/9] md:aspect-[2/1]">
                <img
                  src={sector.img}
                  alt={`${sector.title} sector BIM services`}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="relative p-8 md:p-10 flex flex-col justify-end h-full">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-display text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-200">
                        {sector.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-2 max-w-sm leading-relaxed">
                        {sector.desc}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors duration-200 shrink-0 mt-1" />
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
