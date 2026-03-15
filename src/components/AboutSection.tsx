import { motion } from "framer-motion";

const accreditations = [
  { value: "ISO 9001", label: "Quality Management" },
  { value: "ISO 19650", label: "Information Management" },
  { value: "BIM Level 2", label: "BIM Maturity" },
  { value: "Achilles UVDB", label: "Supply Chain Verification" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left column */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[13px] font-medium tracking-widest uppercase">About IIES</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-foreground leading-[1.1] text-balance mb-8">
              BIM specialists with engineering roots
            </h2>

            {/* Accreditations */}
            <div className="grid grid-cols-2 gap-4">
              {accreditations.map((item, i) => (
                <motion.div
                  key={item.value}
                  className="border-l-2 border-accent pl-4 py-2"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                >
                  <span className="font-heading text-base font-bold text-foreground block">{item.value}</span>
                  <span className="text-muted-foreground text-xs">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="text-foreground/80 text-lg md:text-xl leading-relaxed mb-6">
              IIES is a BIM and digital engineering consultancy headquartered in the United Kingdom. 
              We support Tier-1 contractors, developers and public sector clients with the digital 
              tools and processes needed to deliver complex infrastructure on time and on budget.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              Our team combines deep construction industry knowledge with BIM expertise built over 
              15+ years. We don't just model — we manage information, coordinate disciplines and 
              ensure every data point serves a purpose from design through to asset operation.
            </p>

            {/* Quote */}
            <blockquote className="border-l-2 border-accent pl-6 py-2">
              <p className="text-foreground/70 text-base italic leading-relaxed mb-3">
                "IIES transformed how we manage digital information on our largest infrastructure programme. 
                Their BIM coordination reduced rework by 40% and saved us three months on programme."
              </p>
              <cite className="text-sm text-muted-foreground not-italic">
                — Programme Director, Tier-1 UK Contractor
              </cite>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
