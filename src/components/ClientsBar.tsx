import { motion } from "framer-motion";

const clients = [
  "Network Rail", "HS2 Ltd", "Highways England", "Thames Water",
  "EDF Energy", "Balfour Beatty", "Kier Group", "BAM Nuttall",
  "Mace Group", "Skanska UK"
];

const ClientsBar = () => {
  return (
    <section className="py-14 md:py-20 overflow-hidden border-b border-border">
      <div className="container-wide mb-8">
        <motion.p
          className="text-muted-foreground text-[13px] tracking-wide uppercase font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by leading organisations
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...clients, ...clients].map((client, i) => (
            <span
              key={i}
              className="mx-8 md:mx-12 text-foreground/20 text-xl md:text-2xl font-heading font-bold tracking-tight shrink-0 hover:text-foreground/50 transition-colors duration-300 cursor-default select-none"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsBar;
