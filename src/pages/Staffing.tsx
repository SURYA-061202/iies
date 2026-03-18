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
      <div className="absolute inset-0 rounded-[60px_8px_60px_8px] overflow-hidden bg-zinc-100">
        <motion.img
          src={role.image}
          alt={role.title}
          className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000 ease-out"
        />
        {/* Color Accent Layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>

      {/* Glassmorphic Content Panel */}
      <div
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-x-6 bottom-6 p-8 rounded-[40px_8px_40px_8px] backdrop-blur-xl bg-white/70 border border-white/40 shadow-2xl group-hover:bg-white/90 group-hover:border-accent/40 transition-all duration-500"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center group-hover:bg-accent transition-colors duration-500">
            <role.icon size={22} strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="font-heading text-lg font-bold uppercase tracking-tight leading-none mb-1">{role.title}</h4>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">Technical Specialist</span>
          </div>
        </div>

        <p className="text-muted-foreground text-[13px] leading-relaxed mb-8 group-hover:text-foreground transition-colors duration-500">
          {role.desc}
        </p>

        <div className="pt-6 border-t border-zinc-200 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 group-hover:text-black transition-colors">Tier-1 Resource</span>
          <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:translate-x-1 group-hover:text-accent transition-all duration-300" />
        </div>
      </div>

      {/* 3D Decor Number */}
      <div
        style={{ transform: "translateZ(80px)" }}
        className="absolute top-10 right-10 text-8xl font-black text-white/40 pointer-events-none select-none group-hover:text-accent/20 transition-colors duration-700 tracking-tighter"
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
    <div className="bg-white min-h-screen text-black selection:bg-black selection:text-white font-sans overflow-x-hidden">
      <Header />

      {/* 1. Global Elite Hero - Deep Reveal Theme */}
      <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 border-b border-zinc-100 bg-[#fafafa]">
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
                  <span className="text-accent text-[13px] font-black uppercase tracking-[0.5em]">
                    Human Resources
                  </span>
                </motion.div>
              </div>

              <div className="overflow-hidden mb-8">
                <motion.h1 variants={textRevealVariants} className="font-heading text-5xl lg:text-[4.5rem] font-bold tracking-tight leading-[1] uppercase text-black">
                  Elite Technical <br /> <span className="text-zinc-300">Staffing</span>
                </motion.h1>
              </div>

              <div className="overflow-hidden">
                <motion.p variants={textRevealVariants} className="text-muted-foreground text-lg lg:text-2xl font-medium leading-relaxed max-w-2xl">
                  Strategic capacity scaling for high-compliance digital delivery. We curate the top 1% of global technical AEC talent.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Architectural Detail Backdrop */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 0.5, x: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 right-[-10%] w-2/3 h-full hidden lg:block pointer-events-none"
        >
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover grayscale"
            alt="Office Minimal"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/40 to-[#fafafa]"></div>
        </motion.div>
      </section>

      {/* 2. Global Roster - High-Impact Matrix with 3D Tilt */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="container-wide relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-5 h-5 text-accent" />
                <span className="text-accent text-[13px] font-black uppercase tracking-[0.4em]">Expertise Network</span>
              </div>
              <h3 className="font-heading text-4xl lg:text-5xl font-bold text-foreground leading-tight uppercase">Global Specialists</h3>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-muted-foreground text-sm uppercase tracking-widest font-bold border-l-2 border-accent pl-6 max-w-xs"
            >
              Industry-vetted resources for high-compliance infrastructure.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {staffingRoles.map((role, i) => (
              <TiltCard key={i} role={role} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Talent Engineering - Human Vetting Refined */}
      <section className="py-24 lg:py-40 bg-zinc-50 text-black border-y border-zinc-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
            className="w-full h-full object-cover grayscale"
            alt="Vetting"
          />
        </div>

        <div className="container-wide relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square rounded-[80px_10px_80px_10px] overflow-hidden group shadow-2xl border border-zinc-200"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Assessment"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
              <div className="absolute bottom-12 left-12">
                <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em] mb-3 block italic">Technical Rigor</span>
                <h4 className="text-4xl font-bold text-black tracking-tighter uppercase leading-none">Vetting Protocol</h4>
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
                <span className="text-accent text-[13px] font-black uppercase tracking-[0.4em]">Quality Assurance</span>
              </div>
              <h3 className="font-heading text-5xl lg:text-7xl font-bold tracking-tighter uppercase leading-[0.9] mb-16 text-black">
                Talent <br /> <span className="text-zinc-300">Engineering</span>
              </h3>

              <div className="space-y-12">
                {vettingProtocol.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="flex gap-8 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-500 shadow-xl">
                      <CheckCircle2 size={28} className="text-accent group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h5 className="font-heading text-xl font-bold mb-3 uppercase tracking-tight text-black">{item.t}</h5>
                      <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">{item.d}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-20 px-16 py-6 bg-accent text-white text-[11px] font-black uppercase tracking-[0.5em] hover:bg-black hover:text-white transition-all duration-500 rounded-full flex items-center gap-4 group shadow-2xl shadow-accent/20"
              >
                Request Access
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Strategic Partnership - Final High-Impact CTA */}
      <section className="py-32 lg:py-48 bg-white overflow-hidden relative">
        {/* Subtle Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="container-wide text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-20 h-20 rounded-3xl bg-zinc-50 flex items-center justify-center mx-auto mb-12 shadow-inner border border-zinc-100">
              <Briefcase className="w-10 h-10 text-accent" strokeWidth={1} />
            </div>

            <h2 className="font-heading text-5xl lg:text-[5rem] font-bold uppercase tracking-tight mb-10 text-black leading-none">
              Strategic <span className="text-zinc-200">Partnership</span>
            </h2>

            <p className="text-muted-foreground text-xl lg:text-2xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
              Initialize your technical capacity scaling today. Access our complete matrix of elite experts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "#000", color: "#fff" }}
                whileTap={{ scale: 0.95 }}
                className="px-20 py-8 bg-black text-white text-[11px] font-black uppercase tracking-[0.6em] transition-all duration-500 rounded-full shadow-2xl"
              >
                Request Roster
              </motion.button>
              <Link to="/contact">
                <motion.button
                  className="text-[11px] font-black uppercase tracking-[0.5em] text-accent flex items-center gap-3 group"
                >
                  Speak to an Expert
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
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
