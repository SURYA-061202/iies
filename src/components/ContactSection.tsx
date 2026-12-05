import { motion } from "framer-motion";
import { useState } from "react";

interface ContactSectionProps {
  isHome?: boolean;
}

const ContactSection = ({ isHome }: ContactSectionProps) => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  const inputClasses = "w-full px-0 py-3 bg-transparent border-0 border-b border-border text-sm font-body focus:border-accent focus:outline-none text-foreground placeholder:text-muted-foreground/40 transition-colors";

  return (
    <section id="contact" className={isHome ? "py-24 md:py-36 bg-background" : "pt-8 pb-16 md:pt-12 md:pb-20 bg-background"}>
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-black uppercase tracking-[0.4em]">Contact</span>
            </div>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[0.9] tracking-tighter text-balance text-foreground mb-6 uppercase">
              Initialize <span className="text-muted-foreground/30">Dialogue.</span>
            </h2>
            <p className="text-lg leading-relaxed mb-10 max-w-md text-muted-foreground font-medium tracking-tight">
              Whether you're starting a new programme or need technical support on an existing one, 
              we'd love to hear from you.
            </p>

            <div className={isHome ? "space-y-10" : "space-y-6"}>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Head Office</p>
                <p className="text-foreground text-sm font-bold tracking-tight">
                  Indian Infra, 2nd Floor, Sabari Towers,<br />
                  3rd Avenue, W Block, Anna Nagar, Chennai 600034
                </p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Telephone</p>
                <a href="tel:+918939103103" className="text-foreground text-sm font-bold tracking-tight hover:text-accent transition-colors">+91 89391 03103</a>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Email</p>
                <a href="mailto:business@indianinfra.in" className="text-foreground text-sm font-bold tracking-tight hover:text-accent transition-colors">business@indianinfra.in</a>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-accent opacity-60 group-hover:opacity-100 transition-opacity">Working Hours</p>
                <p className="text-foreground text-sm font-bold tracking-tight">Mon – Sat: 9:00 AM – 6:00 PM</p>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="lg:col-span-7 bg-secondary/10 p-6 md:p-8 lg:p-10 border border-border/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <form className="space-y-7" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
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
                    placeholder="NAME@COMPANY.COM"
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
                  rows={3}
                  className={`${inputClasses} resize-none`}
                  placeholder="OUTLINE YOUR TECHNICAL REQUIREMENTS..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-5 px-12 py-5 bg-accent text-accent-foreground font-black text-[11px] uppercase tracking-[0.4em] hover:bg-foreground hover:text-background transition-all duration-500 shadow-xl group"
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
