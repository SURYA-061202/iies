import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Plan",
    desc: "We review the EIR, define the BEP and establish standards, LOD requirements and deliverable milestones before a single model is opened.",
  },
  {
    num: "02",
    title: "Model",
    desc: "Disciplinary models are built to agreed standards in Revit, Civil 3D or equivalent — with embedded data from day one.",
  },
  {
    num: "03",
    title: "Coordinate",
    desc: "Models are federated in Navisworks for systematic clash detection. We run coordination workshops and issue resolution reports on a weekly cycle.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "Validated models and COBie data are issued through the CDE in structured information drops — ready for construction and asset management.",
  },
];

const ApproachSection = () => {
  return (
    <section id="approach" className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <motion.div
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent text-sm font-medium tracking-wide mb-3">Our Approach</p>
            <h2 className="text-display text-3xl md:text-4xl font-black text-foreground mb-5">
              A clear process, every time.
            </h2>
            <p className="text-body text-muted-foreground leading-relaxed">
              Every project follows the same rigorous BIM workflow — adapted to scale, sector and client requirements but always rooted in ISO 19650 best practice.
            </p>
          </motion.div>

          <div className="lg:col-span-8">
            <div className="space-y-0 divide-y divide-foreground/8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  className="py-8 md:py-10 grid grid-cols-12 gap-4 group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <span className="col-span-2 md:col-span-1 text-accent font-mono text-sm pt-1">
                    {step.num}
                  </span>
                  <div className="col-span-10 md:col-span-11">
                    <h3 className="text-display text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-200">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
