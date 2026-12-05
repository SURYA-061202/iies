import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { bimServiceDetails, serviceRoutes } from "@/data/bimServicesData";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4 mb-6">
    <span className="w-12 h-[2px] bg-accent" />
    <span className="text-accent text-[11px] font-black tracking-[0.4em] uppercase">{children}</span>
  </div>
);

const BIMServiceDetail = () => {
  const { slug = "" } = useParams();
  const service = bimServiceDetails[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-background pt-24 text-foreground">
        <Header />
        <section className="pt-8 pb-16 md:pt-12 md:pb-20">
          <div className="container-wide text-center">
            <p className="text-muted-foreground mb-10">Service not found.</p>
            <Link to="/services" className="text-accent text-[11px] font-black uppercase tracking-[0.3em] hover:text-foreground transition-colors">
              ← Back to Services
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const samePhase = serviceRoutes.filter((r) => r.phase === service.phase && r.slug !== slug);

  return (
    <div className="min-h-screen bg-background pt-24 text-foreground">
      <Header />

      {/* Hero */}
      <section className="pt-8 pb-14 md:pt-12 md:pb-16 border-b border-border/10">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link
              to="/services"
              className="inline-flex items-center gap-4 text-muted-foreground text-[11px] font-black uppercase tracking-[0.3em] hover:text-accent transition-colors group mb-8">
              <span className="group-hover:-translate-x-2 transition-transform">←</span>
              All Services
            </Link>
            <Eyebrow>{service.phase} Phase</Eyebrow>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-[0.9] tracking-tighter text-foreground uppercase mb-6 max-w-4xl">
              {service.title}
            </h1>
            <p className="text-lg leading-relaxed font-medium tracking-tight text-muted-foreground max-w-2xl">
              {service.heroDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-14 md:py-20">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div className="lg:col-span-6" {...fadeUp}>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="font-heading text-2xl md:text-3xl font-bold leading-[0.95] tracking-tighter text-foreground uppercase mb-6">
              {service.overviewTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground font-medium">{service.overviewDescription}</p>
          </motion.div>

          <motion.div className="lg:col-span-6 bg-secondary/10 border border-border/20 p-8 md:p-10" {...fadeUp}>
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-accent mb-6 block">Key Highlights</span>
            <ul className="space-y-4">
              {service.keyPoints.map((point) => (
                <li key={point} className="text-foreground text-[12px] font-bold uppercase tracking-[0.08em] leading-relaxed flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-14 md:py-20 border-t border-border/10">
        <div className="container-wide">
          <motion.div {...fadeUp}>
            <Eyebrow>Deliverables</Eyebrow>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.deliverables.map((d, i) => (
              <motion.div
                key={d.title}
                className="group p-8 bg-background border border-border/20 hover:border-accent/40 transition-all duration-700"
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.08 }}>
                <span className="text-muted-foreground/40 text-[10px] font-black tracking-[0.3em] uppercase mb-5 block group-hover:text-accent transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-lg font-black text-foreground uppercase tracking-tighter leading-none mb-3 group-hover:text-accent transition-colors duration-500">
                  {d.title}
                </h3>
                <p className="text-muted-foreground text-[13px] font-medium leading-relaxed">{d.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-14 md:py-20 border-t border-border/10">
        <div className="container-wide">
          <motion.div {...fadeUp}>
            <Eyebrow>Our Process</Eyebrow>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/20 border border-border/10">
            {service.process.map((step, i) => (
              <motion.div
                key={step.title}
                className="p-8 bg-background"
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.08 }}>
                <span className="text-accent text-xs font-black tracking-[0.2em] uppercase mb-4 block">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-foreground text-[13px] font-black uppercase tracking-widest mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-[13px] font-medium leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries + CTA */}
      <section className="py-14 md:py-20 border-t border-border/10">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div {...fadeUp}>
            <Eyebrow>Industries Served</Eyebrow>
            <div className="flex flex-wrap gap-3">
              {service.industries.map((ind) => (
                <span
                  key={ind}
                  className="px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground border border-border/40 bg-secondary/5">
                  {ind}
                </span>
              ))}
            </div>
          </motion.div>

          {samePhase.length > 0 && (
            <motion.div {...fadeUp}>
              <Eyebrow>More {service.phase} Services</Eyebrow>
              <div className="border-y border-border/10 divide-y divide-border/10">
                {samePhase.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/services/bim/${r.slug}`}
                    className="group flex items-center justify-between py-4 text-[11px] font-black uppercase tracking-[0.15em] text-foreground hover:text-accent transition-colors">
                    {r.title}
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <div className="container-wide mt-14 flex flex-col sm:flex-row items-center justify-between gap-8 border-t border-border/10 pt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-4 text-muted-foreground text-[11px] font-black uppercase tracking-[0.3em] hover:text-accent transition-colors group">
            <span className="group-hover:-translate-x-2 transition-transform">←</span>
            All Services
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-5 px-14 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group">
            Discuss your project
            <span className="group-hover:translate-x-2 transition-transform">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BIMServiceDetail;
