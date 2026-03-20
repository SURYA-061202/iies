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
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[13px] font-medium tracking-widest uppercase">Contact</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold leading-[1.1] text-balance text-foreground mb-4">
              Let's talk about your project
            </h2>
            <p className="text-base leading-relaxed mb-12 max-w-md text-muted-foreground">
              Whether you're starting a new programme or need BIM support on an existing one, 
              we'd love to hear from you.
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium mb-0.5 font-heading text-foreground">Head Office</p>
                <p className="text-muted-foreground text-sm">One Canada Square, Canary Wharf, London E14 5AB</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-0.5 font-heading text-foreground">Telephone</p>
                <p className="text-muted-foreground text-sm">+44 (0)20 7946 0958</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-0.5 font-heading text-foreground">Email</p>
                <p className="text-muted-foreground text-sm">bim@iies.co.uk</p>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-wider block mb-1 text-muted-foreground">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClasses}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-wider block mb-1 text-muted-foreground">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClasses}
                    placeholder="your@email.co.uk"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider block mb-1 text-muted-foreground">Organisation</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={inputClasses}
                  placeholder="Company name"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider block mb-1 text-muted-foreground">Your Project</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className={`${inputClasses} resize-none`}
                  placeholder="Tell us about your programme and how we can help..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 px-10 py-4 bg-accent text-accent-foreground transition-all duration-300 font-semibold text-sm hover:bg-foreground hover:text-background"
              >
                Send Enquiry
                <span>→</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
