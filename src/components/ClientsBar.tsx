import { motion } from "framer-motion";

const ClientsBar = () => {
  return (
    <motion.section
      className="py-10 md:py-14 border-b border-foreground/5"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center">
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
          Trusted by <span className="text-foreground font-medium">Tier-1 contractors</span>, 
          {" "}<span className="text-foreground font-medium">government bodies</span> and 
          {" "}<span className="text-foreground font-medium">private developers</span> delivering 
          critical infrastructure across the United Kingdom.
        </p>
      </div>
    </motion.section>
  );
};

export default ClientsBar;
