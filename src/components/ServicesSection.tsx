import { motion } from "framer-motion";

const services = [
  {
    title: "Structural Engineering",
    desc: "Design, analysis and assessment of structures to BS/EN standards. From feasibility through to detailed design and construction support.",
  },
  {
    title: "Civil Engineering",
    desc: "Earthworks, drainage, highways and infrastructure design. Comprehensive civil solutions for complex multi-disciplinary projects.",
  },
  {
    title: "MEP Services",
    desc: "Mechanical, electrical and plumbing design for commercial, industrial and residential developments across the UK.",
  },
  {
    title: "Project Management",
    desc: "End-to-end delivery oversight including programme management, cost control and stakeholder coordination on Tier-1 frameworks.",
  },
  {
    title: "Site Investigation",
    desc: "Ground investigation, geotechnical assessment and environmental surveys. Rigorous data for informed design decisions.",
  },
  {
    title: "Sustainability & Net Zero",
    desc: "Carbon assessment, BREEAM, energy modelling and sustainability strategies aligned with UK Government net zero targets.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-[15vh] md:py-[20vh] bg-foreground text-background">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent font-mono text-sm uppercase tracking-widest">Services</span>
          <h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-black mt-4">
            Integrated Engineering<br />Services.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-background/10">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="bg-foreground p-8 md:p-12 group cursor-pointer hover:bg-accent transition-colors duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="font-mono text-sm text-background/40 group-hover:text-background/70 tabular">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-display text-xl md:text-2xl font-bold mt-4 mb-4">
                {service.title}
              </h3>
              <p className="text-body text-background/60 group-hover:text-background/80 text-sm leading-relaxed max-w-[45ch]">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
