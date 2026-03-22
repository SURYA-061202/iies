import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import type { SupportingService } from "@/data/servicesData";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

interface Props {
  service: SupportingService;
}

export default function SupportingServicePage({ service }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service.id]);

  return (
    <div className="bg-background min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border/10">
        <div className="container-wide relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <span className="text-accent text-xs font-black uppercase tracking-[0.4em]">
                Service {service.num}
              </span>
              <span className="w-8 h-px bg-border" />
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground uppercase mb-8 leading-[0.9]"
            >
              {service.title}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl lg:text-2xl text-muted-foreground font-medium max-w-2xl leading-relaxed"
            >
              {service.tagline}
            </motion.p>
          </motion.div>
        </div>

        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-accent/20 to-transparent" />
          <img 
            src={service.image} 
            alt="" 
            className="w-full h-full object-cover grayscale blur-sm"
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground uppercase tracking-tighter mb-8">
                The <span className="text-muted-foreground/30">Opportunity</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-12 font-medium">
                {service.detailedDesc}
              </p>

              <div className="bg-secondary/50 backdrop-blur-sm p-8 lg:p-12 border border-border/40">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-8">
                  Core Capabilities
                </h3>
                <div className="space-y-5">
                  {service.capabilities.map((cap) => (
                    <div key={cap} className="flex items-start gap-4 group">
                      <div className="w-5 h-5 rounded-full border border-border/60 flex items-center justify-center shrink-0 mt-1 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                        <div className="w-1 h-1 bg-accent group-hover:bg-background rounded-full" />
                      </div>
                      <span className="text-foreground font-bold uppercase text-[11px] tracking-[0.1em] mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Benefits & Impact */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:pt-20"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-12 border border-border/10">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </div>

              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-foreground uppercase tracking-tighter">
                  Commercial <span className="text-muted-foreground/30">Value</span>
                </h3>
                <div className="grid sm:grid-cols-2 gap-px bg-border/20 border border-border/20">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="p-8 bg-background hover:bg-secondary/30 transition-all duration-500 group">
                      <CheckCircle2 className="w-5 h-5 text-accent mb-6 group-hover:scale-110 transition-transform" />
                      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-40 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2" />
        <div className="container-wide text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl lg:text-7xl font-black uppercase mb-8 leading-[0.85] tracking-tighter">
              Ready to <span className="text-accent">Modernize</span> your workflow?
            </h2>
            <p className="text-lg lg:text-xl text-primary-foreground/60 mb-12 font-medium tracking-tight">
              Our experts are ready to integrate these international-level BIM protocols into your next project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-accent text-accent-foreground px-12 py-6 font-black uppercase text-xs tracking-[0.3em] hover:bg-background hover:text-foreground transition-all flex items-center justify-center gap-4"
              >
                Inquire Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/services" 
                className="border border-primary-foreground/20 px-12 py-6 font-black uppercase text-xs tracking-[0.3em] hover:bg-primary-foreground/10 transition-all"
              >
                All Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
