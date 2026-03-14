import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-[15vh] md:py-[20vh] bg-secondary">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-mono text-sm uppercase tracking-widest">About IIES</span>
            <h2 className="text-display text-3xl md:text-5xl font-black text-foreground mt-4">
              Built on Precision. Driven by Integrity.
            </h2>
          </motion.div>

          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-body text-foreground/70 text-lg leading-relaxed max-w-[65ch] mb-8">
              IIES is a multidisciplinary engineering consultancy headquartered in the United Kingdom. 
              We deliver critical infrastructure and integrated engineering services to Tier-1 contractors, 
              government bodies and private developers across the nation.
            </p>
            <p className="text-body text-foreground/70 text-lg leading-relaxed max-w-[65ch] mb-12">
              Our approach combines deep technical expertise with rigorous project governance, ensuring 
              every structure we touch meets the highest standards of safety, compliance and sustainability. 
              From initial feasibility through to handover, we are embedded in the UK's most significant 
              infrastructure programmes.
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div className="border-l-2 border-accent pl-6">
                <span className="text-display text-2xl font-black text-foreground">ISO 9001</span>
                <p className="text-muted-foreground text-sm mt-1">Quality Management</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <span className="text-display text-2xl font-black text-foreground">ISO 14001</span>
                <p className="text-muted-foreground text-sm mt-1">Environmental</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <span className="text-display text-2xl font-black text-foreground">ISO 45001</span>
                <p className="text-muted-foreground text-sm mt-1">Health & Safety</p>
              </div>
              <div className="border-l-2 border-accent pl-6">
                <span className="text-display text-2xl font-black text-foreground">Achilles</span>
                <p className="text-muted-foreground text-sm mt-1">UVDB Verified</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
