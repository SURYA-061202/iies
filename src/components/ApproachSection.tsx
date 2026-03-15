import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Plan",
    desc: "Review the EIR, define the BEP, establish standards, LOD requirements and deliverable milestones.",
    detail: "Before a single model is opened, we align every stakeholder on what 'good' looks like.",
  },
  {
    num: "02",
    title: "Model",
    desc: "Disciplinary models built to agreed standards in Revit, Civil 3D or equivalent.",
    detail: "Embedded data from day one — geometry is only half the story.",
  },
  {
    num: "03",
    title: "Coordinate",
    desc: "Models federated in Navisworks for systematic clash detection and resolution.",
    detail: "Weekly coordination workshops with structured resolution reports.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Validated models and COBie data issued through the CDE in structured drops.",
    detail: "Ready for construction and asset management — no loose ends.",
  },
];

const ApproachSection = () => {
  return (
    <section id="approach" className="py-24 md:py-36 bg-foreground text-primary-foreground overflow-hidden">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left — sticky heading */}
          <motion.div
            className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[13px] font-medium tracking-widest uppercase">Our Approach</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold leading-[1.1] text-balance mb-6">
              A clear process, every time
            </h2>
            <p className="text-primary-foreground/50 text-base leading-relaxed max-w-md">
              Every project follows the same rigorous BIM workflow — adapted to scale, sector 
              and client requirements but always rooted in ISO 19650 best practice.
            </p>
          </motion.div>

          {/* Right — process steps */}
          <div className="lg:col-span-7">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="group relative pl-16 md:pl-20 pb-16 last:pb-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Vertical line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[22px] md:left-[26px] top-12 bottom-0 w-[1px] bg-primary-foreground/10" />
                )}

                {/* Number circle */}
                <div className="absolute left-0 top-0 w-11 h-11 md:w-[52px] md:h-[52px] rounded-full border border-primary-foreground/15 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                  <span className="text-xs font-heading font-bold text-primary-foreground/40 group-hover:text-accent transition-colors">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground group-hover:text-accent transition-colors duration-300 mb-3">
                  {step.title}
                </h3>
                <p className="text-primary-foreground/60 text-base leading-relaxed mb-2 max-w-lg">
                  {step.desc}
                </p>
                <p className="text-primary-foreground/35 text-sm italic">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
