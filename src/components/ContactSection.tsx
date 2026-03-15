import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  const inputClasses = "w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/15 text-primary-foreground focus:border-accent focus:outline-none transition-colors text-sm placeholder:text-primary-foreground/25 font-body";

  return (
    <section id="contact" className="py-24 md:py-36 bg-foreground text-primary-foreground">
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
            <h2 className="font-heading text-3xl md:text-4xl lg:text-[3.2rem] font-bold leading-[1.1] text-balance mb-4">
              Let's talk about your project
            </h2>
            <p className="text-primary-foreground/50 text-base leading-relaxed mb-12 max-w-md">
              Whether you're starting a new programme or need BIM support on an existing one, 
              we'd love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-primary-foreground text-sm font-medium mb-0.5">Head Office</p>
                  <p className="text-primary-foreground/40 text-sm">One Canada Square, Canary Wharf, London E14 5AB</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-primary-foreground text-sm font-medium mb-0.5">Telephone</p>
                  <p className="text-primary-foreground/40 text-sm">+44 (0)20 7946 0958</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-primary-foreground text-sm font-medium mb-0.5">Email</p>
                  <p className="text-primary-foreground/40 text-sm">bim@iies.co.uk</p>
                </div>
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
                  <label className="text-[11px] font-medium text-primary-foreground/50 uppercase tracking-wider block mb-1">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClasses}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-primary-foreground/50 uppercase tracking-wider block mb-1">Email</label>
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
                <label className="text-[11px] font-medium text-primary-foreground/50 uppercase tracking-wider block mb-1">Organisation</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={inputClasses}
                  placeholder="Company name"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-primary-foreground/50 uppercase tracking-wider block mb-1">Your Project</label>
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
                className="inline-flex items-center gap-3 px-10 py-4 bg-accent text-accent-foreground hover:bg-background hover:text-foreground transition-all duration-300 font-semibold text-sm group"
              >
                Send Enquiry
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
