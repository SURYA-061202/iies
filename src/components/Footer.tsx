import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface AccordionItemProps {
  title: string;
  items: { label: string; to: string }[];
}

const AccordionItem = ({ title, items }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-border/40 py-6 first:border-t-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between group"
      >
        <span className={`text-xl font-bold uppercase tracking-tighter transition-colors duration-300 ${isOpen ? 'text-accent' : 'text-foreground group-hover:text-accent'}`}>
          {title}
        </span>
        {isOpen ? (
          <Minus className="w-5 h-5 text-accent" strokeWidth={1.5} />
        ) : (
          <Plus className="w-5 h-5 text-foreground/40 group-hover:text-accent transition-colors" strokeWidth={1.5} />
        )}
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <ul className="pt-6 space-y-4">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-muted-foreground text-[13px] font-black uppercase tracking-[0.15em] hover:text-accent transition-colors duration-300 block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Footer = () => {

  return (
    <footer className="bg-background text-foreground border-t border-border/10">
      {/* Main footer */}
      <div className="container-wide py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Brand & Technical Info */}
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-1 mb-8">
              <span className="font-heading text-3xl font-black tracking-tighter text-foreground uppercase">IIES</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-12 font-medium tracking-tight">
              A specialized global Digital Engineering consultancy providing high-precision 
              Information Management protocols for Tier-1 infrastructure programmes.
            </p>
            
            {/* Accreditations - Professional Technical Layout */}
            <div className="mb-12">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent/60 mb-6 block">Accreditations</span>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {["ISO 9001", "ISO 19650", "BIM Level 2"].map((acc) => (
                  <span key={acc} className="text-[11px] font-black uppercase tracking-widest text-foreground hover:text-accent transition-colors cursor-default">
                    {acc}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/company/indian-infraa-aec/" },
                { label: "Email", href: "mailto:business@indianinfra.in" },
                { label: "Call", href: "tel:+918939103103" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="px-6 py-2 border border-border/20 text-muted-foreground text-[10px] font-black uppercase tracking-[0.3em] hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-500"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Accordion Navigation */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-accent/40 mb-8 px-1">Sectors</h4>
                <div className="border-b border-border/40">
                  <AccordionItem title="Buildings" items={[
                    { label: "Overview", to: "/sectors/buildings" },
                    { label: "Case Studies", to: "/projects" },
                    { label: "Contact Specialist", to: "/contact" },
                  ]} />
                  <AccordionItem title="Transport" items={[
                    { label: "Overview", to: "/sectors/transport" },
                    { label: "Case Studies", to: "/projects" },
                    { label: "Contact Specialist", to: "/contact" },
                  ]} />
                  <AccordionItem title="Energy" items={[
                    { label: "Overview", to: "/sectors/energy" },
                    { label: "Case Studies", to: "/projects" },
                    { label: "Contact Specialist", to: "/contact" },
                  ]} />
                  <AccordionItem title="Water" items={[
                    { label: "Overview", to: "/sectors/water" },
                    { label: "Case Studies", to: "/projects" },
                    { label: "Contact Specialist", to: "/contact" },
                  ]} />
                </div>
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-accent/40 mb-8 px-1">Services</h4>
                <div className="border-b border-border/40">
                  <AccordionItem title="Information Management" items={[
                    { label: "ISO 19650 Protocols", to: "/services/iso-19650" },
                    { label: "EIR & BEP Creation", to: "/services/eir-bep" },
                    { label: "CDE Governance", to: "/services/cde-setup" },
                  ]} />
                  <AccordionItem title="Digital Engineering" items={[
                    { label: "3D Modelling", to: "/services/modelling" },
                    { label: "Automated Clash Analytics", to: "/services/automated-clash" },
                    { label: "Coordination Workshops", to: "/services/coordination-workshops" },
                  ]} />
                  <AccordionItem title="Project Controls" items={[
                    { label: "4D Scheduling", to: "/services/bim-4d-scheduling" },
                    { label: "5D Cost Management", to: "/services/bim-5d-cost" },
                  ]} />
                  <AccordionItem title="Asset Data" items={[
                    { label: "COBie Delivery", to: "/services/cobie-delivery" },
                    { label: "Digital Twin Integration", to: "/services/coordination-workshops" },
                  ]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/10 bg-secondary/5">
        <div className="container-wide flex flex-col md:flex-row justify-between items-start md:items-center gap-6 py-10">
          <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">
            © 2026 IIES GLOBAL LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
