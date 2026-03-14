import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent text-sm font-medium tracking-wide mb-3">About IIES</p>
            <h2 className="text-display text-3xl md:text-4xl font-black text-foreground">
              BIM specialists with engineering roots.
            </h2>
          </motion.div>

          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <p className="text-body text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              IIES is a BIM and digital engineering consultancy headquartered in the United Kingdom. 
              We support Tier-1 contractors, developers and public sector clients with the digital 
              tools and processes needed to deliver complex infrastructure projects on time and on budget.
            </p>
            <p className="text-body text-foreground/70 text-base md:text-lg leading-relaxed mb-10">
              Our team combines deep construction industry knowledge with BIM expertise built over 
              15+ years. We don't just model — we manage information, coordinate disciplines and 
              ensure every data point serves a purpose from design through to asset operation.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Quality", value: "ISO 9001" },
                { label: "Information Mgmt", value: "ISO 19650" },
                { label: "BIM Maturity", value: "Level 2" },
                { label: "Supply Chain", value: "Achilles UVDB" },
              ].map((item) => (
                <div key={item.value} className="border-l-2 border-accent pl-5">
                  <span className="text-display text-lg font-bold text-foreground">{item.value}</span>
                  <p className="text-muted-foreground text-xs mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
