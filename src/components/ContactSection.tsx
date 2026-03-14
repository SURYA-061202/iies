import { motion } from "framer-motion";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  return (
    <section id="contact" className="py-[15vh] md:py-[20vh]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-mono text-sm uppercase tracking-widest">Contact</span>
            <h2 className="text-display text-3xl md:text-5xl font-black text-foreground mt-4 mb-8">
              Request a Technical Brief.
            </h2>
            <div className="space-y-6 text-body text-muted-foreground">
              <div>
                <p className="text-sm uppercase tracking-widest font-medium text-foreground mb-1">Head Office</p>
                <p>One Canada Square<br />Canary Wharf, London E14 5AB</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest font-medium text-foreground mb-1">Telephone</p>
                <p>+44 (0)20 7946 0958</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest font-medium text-foreground mb-1">Email</p>
                <p>enquiries@iies.co.uk</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest font-medium text-foreground block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border-2 border-foreground/20 text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-medium text-foreground block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border-2 border-foreground/20 text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                    placeholder="your@email.co.uk"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest font-medium text-foreground block mb-2">
                  Company
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-transparent border-2 border-foreground/20 text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                  placeholder="Organisation name"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest font-medium text-foreground block mb-2">
                  Project Details
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-transparent border-2 border-foreground/20 text-foreground focus:border-accent focus:outline-none transition-colors text-sm resize-none"
                  placeholder="Describe your project requirements..."
                />
              </div>
              <motion.button
                type="submit"
                whileTap={{ x: 2, y: 2 }}
                className="px-10 py-4 bg-foreground text-background border-2 border-foreground hover:bg-accent hover:border-accent transition-colors duration-200 uppercase tracking-widest font-bold text-sm shadow-brutal"
              >
                Submit Enquiry
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
