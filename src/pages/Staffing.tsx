import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from "react";
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Target, Users, CheckCircle2, Briefcase } from 'lucide-react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { staffingRoles, vettingProtocol } from "../data/servicesData";

// --- 3D Tilt Card Component ---
const TiltCard = ({ role, index }: { role: any, index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group h-[480px] w-full cursor-pointer"
    >
      {/* Background Image Layer with Reveal */}
      <div className="absolute inset-0 rounded-[60px_8px_60px_8px] overflow-hidden bg-secondary/30 border border-border/10">
        <motion.img
          src={role.image}
          alt={role.title}
          className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000 ease-out"
        />
        {/* Color Accent Layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>

      {/* Glassmorphic Content Panel */}
      <div
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-x-6 bottom-6 p-8 rounded-[40px_8px_40px_8px] backdrop-blur-3xl bg-background/80 border border-border/40 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] group-hover:bg-background group-hover:border-accent/40 transition-all duration-500"
      >
        <div className="mb-6">
          <h4 className="font-heading text-lg lg:text-xl font-bold uppercase tracking-tighter leading-none mb-2 text-foreground transition-colors group-hover:text-accent">{role.title}</h4>
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-accent opacity-80">Technical Specialist</span>
        </div>

        <p className="text-muted-foreground text-[12px] uppercase font-black tracking-[0.1em] leading-relaxed mb-10 h-16 overflow-hidden opacity-70 group-hover:opacity-100 transition-opacity duration-500">
          {role.desc}
        </p>

        <div className="pt-6 border-t border-border/40 flex items-center justify-between">
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 group-hover:text-foreground transition-colors">Tier-1 Resource</span>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-2 group-hover:text-accent transition-all duration-300" />
        </div>
      </div>

      {/* 3D Decor Number */}
      <div
        style={{ transform: "translateZ(80px)" }}
        className="absolute top-10 right-10 text-8xl font-black text-foreground/5 pointer-events-none select-none group-hover:text-accent/10 transition-colors duration-700 tracking-tighter"
      >
        0{index + 1}
      </div>
    </motion.div>
  );
};

export default function Staffing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3
      }
    }
  };

  const textRevealVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any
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
    <div className="bg-background min-h-screen text-foreground selection:bg-accent/30 selection:text-white font-sans overflow-x-hidden">
      <Header />

      {/* 1. Global Elite Hero - Deep Reveal Theme */}
      <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 border-b border-border/5 bg-secondary/10">
        <div className="container-wide relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <div className="overflow-hidden mb-6">
                <motion.div variants={textRevealVariants} className="flex items-center gap-3">
                  <span className="w-12 h-[2px] bg-accent"></span>
                  <span className="text-accent text-[11px] font-black uppercase tracking-[0.5em]">
                    Human Resources
                  </span>
                </motion.div>
              </div>

              <div className="overflow-hidden mb-8">
                <motion.h1 variants={textRevealVariants} className="font-heading text-3xl lg:text-4xl font-bold tracking-tighter leading-[0.9] uppercase text-foreground">
                  Elite Technical <br /> <span className="text-muted-foreground/30">Staffing</span>
                </motion.h1>
              </div>

              <div className="overflow-hidden">
                <motion.p variants={textRevealVariants} className="text-muted-foreground text-lg lg:text-2xl font-medium leading-relaxed max-w-2xl tracking-tight">
                  Strategic capacity scaling for high-compliance digital delivery. We curate the top 1% of global technical AEC talent.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Architectural Detail Backdrop */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 0.3, x: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 right-[-10%] w-2/3 h-full hidden lg:block pointer-events-none"
        >
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover grayscale"
            alt="Office Minimal"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/40 to-secondary/10"></div>
        </motion.div>
      </section>

      {/* 2. Global Roster - High-Impact Matrix with 3D Tilt */}
      <section className="py-24 lg:py-32 relative overflow-hidden bg-background">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="container-wide relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Expertise Network</span>
              </div>
              <h3 className="font-heading text-3xl lg:text-4xl font-black text-foreground leading-tight uppercase tracking-tighter">Global Specialists</h3>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] font-black border-l-2 border-accent pl-6 max-w-xs leading-relaxed opacity-60"
            >
              Industry-vetted resources for high-compliance infrastructure.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {staffingRoles.map((role, i) => (
              <TiltCard key={role.title} role={role} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Talent Engineering - Human Vetting Refined */}
      <section className="py-24 lg:py-40 bg-secondary/20 text-foreground border-y border-border/10 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
            className="w-full h-full object-cover grayscale"
            alt="Vetting"
          />
        </div>

        <div className="container-wide relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square rounded-[80px_10px_80px_10px] overflow-hidden group shadow-2xl border border-border/10"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-1000 group-hover:scale-110"
                alt="Assessment"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <div className="absolute bottom-12 left-12">
                <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em] mb-4 block">Technical Rigor</span>
                <h4 className="text-4xl lg:text-5xl font-black text-foreground tracking-tighter uppercase leading-none">Vetting Protocol</h4>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              <div className="flex items-center gap-3 mb-8">
                <Target className="w-5 h-5 text-accent" />
                <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Quality Assurance</span>
              </div>
              <h3 className="font-heading text-4xl lg:text-5xl font-black tracking-tighter uppercase leading-[0.85] mb-16 text-foreground">
                Talent <br /> <span className="text-muted-foreground/20">Engineering</span>
              </h3>

              <div className="space-y-12">
                {vettingProtocol.map((item, i) => (
                  <motion.div
                    key={item.t}
                    variants={itemVariants}
                    className="flex gap-8 group"
                  >
                    <div className="pt-2">
                       <span className="text-accent font-black text-xs tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                         0{i + 1}
                       </span>
                    </div>
                    <div>
                      <h5 className="font-heading text-lg lg:text-xl font-bold mb-3 uppercase tracking-tighter text-foreground">{item.t}</h5>
                      <p className="text-muted-foreground text-[11px] uppercase font-black tracking-[0.1em] opacity-70 leading-relaxed max-w-sm">{item.d}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                variants={itemVariants}
                className="mt-20 px-16 py-8 bg-accent text-accent-foreground text-[11px] font-black uppercase tracking-[0.5em] hover:bg-foreground hover:text-background transition-all duration-500 flex items-center gap-4 group shadow-xl"
              >
                Request Access
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Strategic Partnership - Final High-Impact CTA */}
      <section className="py-32 lg:py-56 bg-background overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="container-wide text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-20 h-20 rounded-3xl bg-secondary/50 flex items-center justify-center mx-auto mb-16 border border-border/20 shadow-inner">
              <Briefcase className="w-8 h-8 text-accent" strokeWidth={1} />
            </div>

            <h2 className="font-heading text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-10 text-foreground leading-[0.85]">
              Strategic <br/> <span className="text-muted-foreground/10">Partnership</span>
            </h2>

            <p className="text-muted-foreground text-xl lg:text-2xl font-medium mb-20 max-w-2xl mx-auto leading-relaxed tracking-tight">
              Initialize your technical capacity scaling today. Access our complete matrix of elite experts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                className="px-20 py-8 bg-foreground text-background text-[11px] font-black uppercase tracking-[0.6em] hover:bg-accent hover:text-accent-foreground transition-all duration-500 shadow-xl"
              >
                Request Roster
              </motion.button>
              <Link to="/contact">
                <motion.button
                  className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.5em] text-accent flex items-center gap-4 group border border-border/10 hover:border-accent/40 transition-colors"
                >
                  Speak to an Expert
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-3 transition-transform" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
