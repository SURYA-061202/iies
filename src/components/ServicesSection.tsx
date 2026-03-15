import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "BIM Management & Coordination",
    desc: "Full BIM management from EIR review through to model delivery. We coordinate multi-disciplinary teams to produce clash-free, federated models.",
    tags: ["ISO 19650", "BEP", "Federation"],
  },
  {
    num: "02",
    title: "3D Modelling & Digital Twins",
    desc: "Accurate, LOD-compliant 3D models in Revit, Navisworks and Civil 3D. Living digital twins that support decision-making beyond handover.",
    tags: ["Revit", "Civil 3D", "Digital Twin"],
  },
  {
    num: "03",
    title: "Clash Detection & Resolution",
    desc: "Systematic spatial coordination using Navisworks and BIM Collab. We identify and resolve clashes before they reach site.",
    tags: ["Navisworks", "BIM Collab", "QA"],
  },
  {
    num: "04",
    title: "4D & 5D BIM",
    desc: "Linking programme schedules and cost data to 3D models. Visual construction sequencing and quantity-linked cost intelligence.",
    tags: ["Scheduling", "Cost", "Sequencing"],
  },
  {
    num: "05",
    title: "COBie & Data Delivery",
    desc: "Structured data drops in COBie format to BS 1192 and ISO 19650. Asset information complete, validated and ready for FM systems.",
    tags: ["COBie", "BS 1192", "Handover"],
  },
  {
    num: "06",
    title: "CDE Setup & Management",
    desc: "Common Data Environment configuration on ACC, Asite, Viewpoint and SharePoint. Naming conventions, workflows and access controls.",
    tags: ["ACC", "Asite", "Workflows"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-36">
      <div className="container-wide">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[13px] font-medium tracking-widest uppercase">Our Services</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-foreground leading-[1.1] text-balance">
              End-to-end BIM capability for every project stage
            </h2>
          </motion.div>
          <motion.div
            className="lg:col-span-5 lg:flex lg:items-end"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground text-base leading-relaxed max-w-md lg:ml-auto">
              From feasibility through to asset operation, our BIM services are structured to deliver 
              maximum value at every RIBA stage.
            </p>
          </motion.div>
        </div>

        {/* Services list — editorial style, not cards */}
        <div className="border-t border-border">
          {services.map((service, i) => (
            <motion.a
              key={service.num}
              href="#contact"
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-b border-border items-start cursor-pointer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <span className="md:col-span-1 text-muted-foreground/40 text-sm font-heading font-medium">
                {service.num}
              </span>
              <h3 className="md:col-span-4 font-heading text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="md:col-span-5 text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>
              <div className="md:col-span-2 flex items-center justify-end">
                <div className="flex items-center gap-2 text-muted-foreground/40 group-hover:text-accent transition-colors duration-300">
                  <span className="text-xs font-medium hidden lg:inline">Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
