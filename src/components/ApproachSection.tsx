import { motion } from "framer-motion";

const steps = [
{
  num: "01",
  title: "Plan",
  desc: "Review the EIR, define the BEP, establish standards, LOD requirements and deliverable milestones.",
  detail: "Before a single model is opened, we align every stakeholder on what 'good' looks like."
},
{
  num: "02",
  title: "Model",
  desc: "Disciplinary models built to agreed standards in Revit, Civil 3D or equivalent.",
  detail: "Embedded data from day one — geometry is only half the story."
},
{
  num: "03",
  title: "Coordinate",
  desc: "Models federated in Navisworks for systematic clash detection and resolution.",
  detail: "Weekly coordination workshops with structured resolution reports."
},
{
  num: "04",
  title: "Deliver",
  desc: "Validated models and COBie data issued through the CDE in structured drops.",
  detail: "Ready for construction and asset management — no loose ends."
}];


const ApproachSection = ({ isHome }: { isHome?: boolean }) => {
  return (
    <section id="approach" className="py-24 md:py-36 overflow-hidden bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left — sticky heading */}
          <motion.div
            className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Our Approach</span>
            </div>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[0.9] tracking-tighter text-balance text-foreground mb-10 uppercase">
              Rigorous <br /> <span className="text-muted-foreground/30">Process</span> <br /> Every Time.
            </h2>
            <p className="text-lg leading-relaxed max-w-md text-muted-foreground font-medium tracking-tight">
              Every project follows the same rigorous engineering workflow — adapted to scale, sector 
              and client requirements but always rooted in ISO 19650 best practice.
            </p>
          </motion.div>
 
          {/* Right — process steps */}
          <div className="lg:col-span-7">
            {steps.map((step, i) =>
            <motion.div
              key={step.num}
              className="group relative pl-20 md:pl-28 pb-16 last:pb-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}>
              
                {/* Vertical line */}
                {i < steps.length - 1 &&
               <div className="absolute left-[26px] md:left-[31px] top-16 bottom-0 w-px bg-border/20" />
               }
 
                {/* Number */}
                <div className="absolute left-0 top-0 w-14 h-14 md:w-16 md:h-16 border border-border/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500 rounded-full shadow-xl">
                  <span className="text-[10px] font-black tracking-[0.2em] text-muted-foreground group-hover:text-accent-foreground transition-colors uppercase">
                    {step.num}
                  </span>
                </div>
 
                <h3 className="font-heading text-3xl lg:text-4xl font-black group-hover:text-accent transition-colors duration-500 mb-4 text-foreground uppercase tracking-tighter leading-none">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed mb-4 max-w-lg text-muted-foreground font-medium">
                  {step.desc}
                </p>
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-accent/40" />
                  <p className="text-[10px] uppercase font-black tracking-[0.1em] text-muted-foreground/40 group-hover:text-muted-foreground transition-colors">
                    {step.detail}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);
};

export default ApproachSection;
