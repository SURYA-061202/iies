import { motion } from "framer-motion";
import { useState } from "react";

interface ContactSectionProps {
  isHome?: boolean;
}

const ContactSection = ({ isHome }: ContactSectionProps) => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  const inputClasses = "w-full px-0 py-3 bg-transparent border-0 border-b border-border text-sm font-body focus:border-accent focus:outline-none text-foreground placeholder:text-muted-foreground/40 transition-colors";

  return (
    <section id="contact" className="py-24 md:py-36 bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Contact</span>
            </div>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[0.9] tracking-tighter text-balance text-foreground mb-10 uppercase">
              Initialize <span className="text-muted-foreground/30">Dialogue.</span>
            </h2>
            <p className="text-lg leading-relaxed mb-16 max-w-md text-muted-foreground font-medium tracking-tight">
              Whether you're starting a new programme or need technical support on an existing one, 
              we'd love to hear from you.
            </p>

            <div className="space-y-10">
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Head Office</p>
                <p className="text-foreground text-sm font-bold tracking-tight">One Canada Square, Canary Wharf, London E14 5AB</p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Telephone</p>
                <p className="text-foreground text-sm font-bold tracking-tight">+44 (0)20 7946 0958</p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Email</p>
                <p className="text-foreground text-sm font-bold tracking-tight uppercase">info@iies.co.uk</p>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="lg:col-span-7 bg-secondary/10 p-10 lg:p-16 border border-border/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] block mb-2 text-muted-foreground opacity-60">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClasses}
                    placeholder="E.G. ALEXANDER STERLING"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] block mb-2 text-muted-foreground opacity-60">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClasses}
                    placeholder="DEPT@ORGANISATION.CO.UK"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.3em] block mb-2 text-muted-foreground opacity-60">Organisation</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={inputClasses}
                  placeholder="TIER-1 ARCHITECT / CONTRACTOR"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.3em] block mb-2 text-muted-foreground opacity-60">Project Brief</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className={`${inputClasses} resize-none`}
                  placeholder="OUTLINE YOUR TECHNICAL REQUIREMENTS..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-5 px-14 py-6 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group"
              >
                Submit Enquiry
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
