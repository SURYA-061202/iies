import { motion } from 'framer-motion';
import { useEffect } from "react";
import { ArrowRight, Globe, Target, Users, CheckCircle2, Briefcase } from 'lucide-react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { staffingRoles, vettingProtocol } from "../data/servicesData";

export default function Staffing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any
      }
    }
  };

  return (
    <div className="bg-white min-h-screen text-black selection:bg-black selection:text-white font-sans overflow-x-hidden">
      <Header />
      
      {/* 1. Elite Hero - Compact & Sophisticated */}
      <section className="relative pt-24 pb-12 lg:pt-40 lg:pb-16 border-b border-zinc-100">
        <div className="container-wide relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[2px] bg-accent"></span>
                <span className="text-accent text-[13px] font-medium tracking-widest uppercase">
                  Technical Staffing
                </span>
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="font-heading text-4xl lg:text-[3.2rem] font-bold tracking-tight leading-[1.1] mb-8 uppercase text-black">
                Strategic <br /> <span className="text-zinc-300">Talent Capacity</span>
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-muted-foreground text-base lg:text-lg leading-relaxed max-w-2xl">
                The global backbone for AEC technical excellence. We provide precision-vetted engineering resources for high-compliance infrastructure delivery.
              </motion.p>
            </motion.div>
          </div>
        </div>

        {/* Reliable High-End Technical Imagery */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.12, scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 right-[-5%] w-1/2 h-full hidden lg:block"
        >
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale"
            alt="Elite Modern Workspace"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/50 to-white"></div>
        </motion.div>
      </section>

      {/* 2. Resource Matrix - Aligned with ServicesSection Style */}
      <section className="py-12 lg:py-16 bg-zinc-50/20">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10 px-2">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-accent" />
                <span className="text-accent text-[13px] font-medium tracking-widest uppercase">
                  Global Roster
                </span>
              </div>
              <h3 className="font-heading text-3xl lg:text-[2.8rem] font-bold text-foreground leading-[1.1] uppercase">Discipline Matrix</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staffingRoles.map((role, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[60px_8px_60px_8px] border border-zinc-100 hover:border-accent/40 transition-all duration-700 group relative overflow-hidden shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-300 group-hover:bg-accent group-hover:text-white transition-all duration-500 mb-8">
                     <role.icon size={24} strokeWidth={1} />
                  </div>
                  <h4 className="font-heading text-xl lg:text-2xl font-bold tracking-tight text-foreground transition-colors uppercase mb-4 uppercase">
                    {role.title}
                  </h4>
                  <p className="text-muted-foreground text-[13px] leading-relaxed mb-8">
                    {role.desc}
                  </p>
                  <div className="pt-6 border-t border-zinc-50 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-300 group-hover:text-accent transition-all duration-300">Elite Resource</span>
                    <ArrowRight className="w-4 h-4 text-zinc-200 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
                {/* Background Decor Number */}
                <div className="absolute -bottom-2 -right-2 text-8xl font-black text-zinc-50 select-none group-hover:text-accent/[0.05] transition-colors duration-500 tracking-tighter">0{i+1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vetting - Specialized Engineering Talent Focus */}
      <section className="py-16 lg:py-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            {/* Staffing/People Related Image - Reliable Team Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square lg:aspect-[4/5] rounded-[80px_10px_80px_10px] overflow-hidden group shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-1000 group-hover:scale-110"
                alt="Elite Technical Staffing"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
              <div className="absolute bottom-12 left-12">
                <span className="text-accent text-[11px] font-bold uppercase tracking-[0.3em] mb-3 block">Expertise Assurance</span>
                <h4 className="text-3xl font-bold text-white tracking-tighter uppercase leading-none">Surgical Vetting</h4>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-5 h-5 text-accent" />
                <span className="text-accent text-[13px] font-medium tracking-widest uppercase">
                  Technical Precision
                </span>
              </div>
              <h3 className="font-heading text-4xl lg:text-[3.2rem] font-bold tracking-tighter uppercase leading-[1] mb-12 text-foreground">
                Talent <br /> <span className="text-zinc-200">Engineering</span>
              </h3>
              
              <div className="space-y-10">
                {vettingProtocol.map((item, i) => (
                  <motion.div 
                    key={i}
                    variants={itemVariants}
                    className="flex gap-6 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-sm">
                      <CheckCircle2 size={24} strokeWidth={1} />
                    </div>
                    <div>
                      <h5 className="font-heading text-lg font-bold mb-2 uppercase tracking-tight text-foreground">{item.t}</h5>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">{item.d}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-16 px-12 py-5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-accent transition-all duration-500 rounded-full flex items-center gap-4 group shadow-xl"
              >
                Access Specialists
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Contact / Partnership Roster - Aligned Aesthetic */}
      <section className="py-16 lg:py-24 bg-zinc-50/40 border-t border-zinc-100">
        <div className="container-wide text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Briefcase className="w-12 h-12 text-zinc-200 mx-auto mb-10" strokeWidth={1} />
            <h2 className="font-heading text-4xl lg:text-[2.8rem] font-bold uppercase tracking-tight mb-8 text-black">
              Strategic Capacity Integration
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg mb-12 max-w-xl mx-auto leading-relaxed">
              Scale your technical output with the world's elite digital engineering talent. Discuss your resource mapping today.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#000", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="px-16 py-6 border-2 border-zinc-200 text-black text-[11px] font-bold uppercase tracking-[0.4em] transition-all duration-500 rounded-full hover:border-black"
            >
              Request Roster Access
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
