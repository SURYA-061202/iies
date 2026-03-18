import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import transportImg from "@/assets/project-transport.jpg";
import energyImg from "@/assets/project-energy.jpg";
import buildingsImg from "@/assets/project-buildings.jpg";
import waterImg from "@/assets/project-water.jpg";

const sectors = [
{
  title: "Transport",
  desc: "BIM coordination for highways, rail, bridges and tunnel programmes across multi-contractor environments.",
  img: transportImg,
  stat: "200+ models"
},
{
  title: "Energy",
  desc: "Digital twins and 4D BIM for power generation, transmission and renewable energy infrastructure.",
  img: energyImg,
  stat: "£800M+ delivered"
},
{
  title: "Buildings",
  desc: "Full lifecycle BIM from concept through to COBie handover for commercial, residential and public buildings.",
  img: buildingsImg,
  stat: "50+ projects"
},
{
  title: "Water",
  desc: "3D modelling and information management for treatment works, supply networks and flood defence.",
  img: waterImg,
  stat: "Level 2 BIM"
}];


interface SectorsSectionProps {
  isHome?: boolean;
}

const SectorsSection = ({ isHome }: SectorsSectionProps) => {
  const displaySectors = isHome ? sectors.slice(0, 2) : sectors;

  return (
    <section id="sectors" className={`py-24 md:py-36 transition-colors duration-500 ${isHome ? "bg-black" : "bg-white"}`}>
      <div className="container-wide">
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-[13px] font-medium tracking-widest uppercase">Sectors</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <h2 className={`font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold leading-[1.1] text-balance transition-colors duration-500 ${
              isHome ? "text-white" : "text-black"
            }`}>
              BIM delivery across the UK's core infrastructure sectors
            </h2>
            <p className={`text-base leading-relaxed md:text-right max-w-md md:ml-auto transition-colors duration-500 ${
              isHome ? "text-white/50" : "text-zinc-500"
            }`}>
              We adapt our digital engineering approach to the specific standards and workflows of each sector.
            </p>
          </div>
        </motion.div>

        {/* Sectors — asymmetric magazine grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {displaySectors.map((sector, i) =>
          <motion.div
            key={sector.title}
            className={`group relative overflow-hidden cursor-pointer ${
            i === 0 ? "md:row-span-2 md:aspect-auto aspect-[4/3]" : "aspect-[16/9]"}`
            }
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}>
            
              <Link to="/sectors" className="block h-full w-full">
                <img
                src={sector.img}
                alt={`${sector.title} sector — BIM services`}
                className="absolute inset-0 w-full h-full object-cover img-zoom" />
              
                <div className={`absolute inset-0 transition-colors duration-500 ${
                  isHome ? "bg-black/60 group-hover:bg-black/50" : "bg-white/10 group-hover:bg-black/40"
                }`} />

                <div className="relative h-full flex flex-col justify-end p-6 md:p-8 lg:p-10">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-block text-accent text-[11px] font-bold tracking-widest uppercase mb-3">
                        {sector.stat}
                      </span>
                      <h3 className={`font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-2 transition-colors duration-500 ${
                        isHome ? "text-white" : "text-white"
                      }`}>
                        {sector.title}
                      </h3>
                      <p className={`text-sm leading-relaxed max-w-sm transition-colors duration-500 ${
                        isHome ? "text-white/60" : "text-white/90 font-medium"
                      }`}>
                        {sector.desc}
                      </p>
                    </div>
                    <div className="shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 text-white group-hover:text-accent-foreground transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>

        {isHome &&
        <div className="mt-16 text-center">
            <Link
            to="/sectors"
            className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-accent-foreground font-bold text-[11px] uppercase tracking-widest hover:translate-y-[-4px] transition-all duration-300 shadow-lg shadow-accent/20">
            
              View All Sectors
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        }
      </div>
    </section>);

};

export default SectorsSection;