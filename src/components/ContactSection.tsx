import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";

interface ContactSectionProps {
  isHome?: boolean;
}

const ContactSection = ({ isHome }: ContactSectionProps) => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  const inputClasses = `w-full px-0 py-3 bg-transparent border-0 border-b transition-colors text-sm font-body focus:border-accent focus:outline-none ${
    isHome 
      ? "border-white/10 text-white placeholder:text-white/20" 
      : "border-zinc-200 text-black placeholder:text-zinc-400"
  }`;

  return (
    <section id="contact" className={`py-24 md:py-36 transition-colors duration-500 ${isHome ? "bg-black text-white" : "bg-white text-black"}`}>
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
            <p className={`text-base leading-relaxed mb-12 max-w-md ${isHome ? "text-white/50" : "text-zinc-500"}`}>
              Whether you're starting a new programme or need BIM support on an existing one, 
              we'd love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-sm font-medium mb-0.5 font-heading">Head Office</p>
                  <p className={isHome ? "text-white/40 text-sm" : "text-zinc-500 text-sm"}>One Canada Square, Canary Wharf, London E14 5AB</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-sm font-medium mb-0.5 font-heading">Telephone</p>
                  <p className={isHome ? "text-white/40 text-sm" : "text-zinc-500 text-sm"}>+44 (0)20 7946 0958</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="text-sm font-medium mb-0.5 font-heading">Email</p>
                  <p className={isHome ? "text-white/40 text-sm" : "text-zinc-500 text-sm"}>bim@iies.co.uk</p>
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
                  <label className={`text-[11px] font-medium uppercase tracking-wider block mb-1 ${isHome ? "text-white/40" : "text-zinc-400"}`}>Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClasses}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className={`text-[11px] font-medium uppercase tracking-wider block mb-1 ${isHome ? "text-white/40" : "text-zinc-400"}`}>Email</label>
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
                <label className={`text-[11px] font-medium uppercase tracking-wider block mb-1 ${isHome ? "text-white/40" : "text-zinc-400"}`}>Organisation</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={inputClasses}
                  placeholder="Company name"
                />
              </div>
              <div>
                <label className={`text-[11px] font-medium uppercase tracking-wider block mb-1 ${isHome ? "text-white/40" : "text-zinc-400"}`}>Your Project</label>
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
                className={`inline-flex items-center gap-3 px-10 py-4 bg-accent text-accent-foreground transition-all duration-300 font-semibold text-sm group ${
                  isHome ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"
                }`}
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
