import { motion } from "framer-motion";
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
    <section id="sectors" className="py-24 md:py-36 bg-background">
      <div className="container-wide">
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          
          <div className="flex items-center gap-3 mb-8">
            <span className="w-12 h-[2px] bg-accent" />
            <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Sectors</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[0.9] tracking-tighter text-balance text-foreground uppercase">
              BIM delivery across <span className="text-muted-foreground/30">Global</span> infrastructure
            </h2>
            <p className="text-lg leading-relaxed lg:text-right max-w-md lg:ml-auto text-muted-foreground font-medium tracking-tight">
              We adapt our digital engineering approach to the specific standards and workflows of each sector.
            </p>
          </div>
        </motion.div>

        {/* Sectors grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border/20 border border-border/10">
          {displaySectors.map((sector, i) =>
          <motion.div
            key={sector.title}
            className={`group relative overflow-hidden cursor-pointer bg-background ${
            i === 0 ? "md:row-span-2 md:aspect-auto aspect-[4/3]" : "aspect-[16/9]"}`
            }
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}>
            
              <Link to="/sectors" className="block h-full w-full">
                <img
                src={sector.img}
                alt={`${sector.title} sector — BIM services`}
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 img-zoom" />
              
                <div className="absolute inset-0 bg-background/80 group-hover:bg-background/40 transition-colors duration-700" />

                <div className="relative h-full flex flex-col justify-end p-8 md:p-12 lg:p-16">
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <span className="inline-block text-accent text-[11px] font-black tracking-[0.3em] uppercase mb-4 opacity-80">
                        {sector.stat}
                      </span>
                      <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-foreground uppercase tracking-tighter leading-none">
                        {sector.title}
                      </h3>
                      <p className="text-[11px] leading-relaxed max-w-sm text-muted-foreground uppercase font-black tracking-[0.1em] opacity-60 group-hover:opacity-100 transition-opacity">
                        {sector.desc}
                      </p>
                    </div>
                    <div className="shrink-0 w-14 h-14 border border-border/40 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500 rounded-full">
                      <span className="text-foreground group-hover:text-background text-lg transition-colors group-hover:scale-110">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>

        {isHome &&
        <div className="mt-20 text-center">
            <Link
            to="/sectors"
            className="inline-flex items-center gap-5 px-14 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group">
              View All Sectors
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        }
      </div>
    </section>);
};

export default SectorsSection;
