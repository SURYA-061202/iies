import { motion } from "framer-motion";
import { Box, Layers, ScanSearch, CalendarClock, FileSpreadsheet, FolderSync } from "lucide-react";

const services = [
  {
    icon: Box,
    title: "BIM Management & Coordination",
    desc: "Full BIM management from EIR review through to model delivery. We coordinate multi-disciplinary teams to produce clash-free, federated models on time and to standard.",
  },
  {
    icon: Layers,
    title: "3D Modelling & Digital Twins",
    desc: "Accurate, LOD-compliant 3D models in Revit, Navisworks and Civil 3D. We build living digital twins that support operational decision-making beyond handover.",
  },
  {
    icon: ScanSearch,
    title: "Clash Detection & Resolution",
    desc: "Systematic spatial coordination using Navisworks and BIM Collab. We identify and resolve clashes before they reach site — saving time, cost and rework.",
  },
  {
    icon: CalendarClock,
    title: "4D & 5D BIM",
    desc: "Linking programme schedules and cost data to 3D models. We provide visual construction sequencing and quantity-linked cost intelligence for better project control.",
  },
  {
    icon: FileSpreadsheet,
    title: "COBie & Information Delivery",
    desc: "Structured data drops in COBie format to BS 1192 and ISO 19650. We ensure your asset information is complete, validated and ready for FM systems.",
  },
  {
    icon: FolderSync,
    title: "CDE Setup & Management",
    desc: "Common Data Environment configuration on platforms including Autodesk Construction Cloud, Asite, Viewpoint and SharePoint. We establish naming, workflows and access controls.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-foreground text-background">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div
          className="max-w-2xl mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-accent text-sm font-medium tracking-wide mb-3">Our BIM Services</p>
          <h2 className="text-display text-3xl md:text-4xl lg:text-5xl font-black">
            End-to-end BIM capability for every project stage.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className="p-8 border border-background/10 hover:border-accent/40 transition-colors duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Icon className="w-6 h-6 text-accent mb-5" strokeWidth={1.5} />
                <h3 className="text-display text-lg font-bold mb-3 group-hover:text-accent transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-background/55 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
