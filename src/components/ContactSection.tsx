import { motion } from "framer-motion";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  return (
    <section id="contact" className="py-20 md:py-28 bg-foreground text-background">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent text-sm font-medium tracking-wide mb-3">Contact</p>
            <h2 className="text-display text-3xl md:text-4xl font-black mb-8">
              Let's talk about your project.
            </h2>
            <div className="space-y-5 text-background/60 text-sm">
              <div>
                <p className="text-background font-medium text-xs uppercase tracking-wide mb-1">Head Office</p>
                <p>One Canada Square<br />Canary Wharf, London E14 5AB</p>
              </div>
              <div>
                <p className="text-background font-medium text-xs uppercase tracking-wide mb-1">Telephone</p>
                <p>+44 (0)20 7946 0958</p>
              </div>
              <div>
                <p className="text-background font-medium text-xs uppercase tracking-wide mb-1">Email</p>
                <p>bim@iies.co.uk</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium text-background/80 block mb-1.5">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-background/5 border border-background/15 text-background focus:border-accent focus:outline-none transition-colors text-sm placeholder:text-background/30"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-background/80 block mb-1.5">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-background/5 border border-background/15 text-background focus:border-accent focus:outline-none transition-colors text-sm placeholder:text-background/30"
                    placeholder="your@email.co.uk"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-background/80 block mb-1.5">Company</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-background/5 border border-background/15 text-background focus:border-accent focus:outline-none transition-colors text-sm placeholder:text-background/30"
                  placeholder="Organisation"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-background/80 block mb-1.5">Tell us about your project</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-background/5 border border-background/15 text-background focus:border-accent focus:outline-none transition-colors text-sm resize-none placeholder:text-background/30"
                  placeholder="What are you working on?"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200 font-semibold text-sm"
              >
                Send Enquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
