import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/5 selection:bg-white selection:text-black">
      {/* Main footer */}
      <div className="container-wide py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-1 mb-4">
              <span className="font-heading text-2xl font-bold tracking-tight">IIES</span>

            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs mb-6">
              BIM & Digital Engineering for the UK's critical infrastructure programmes.
            </p>
            <div className="flex gap-3">
              {["LinkedIn", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-4 py-2 border border-white/15 text-white/70 text-xs font-medium hover:border-accent hover:text-accent transition-all duration-300 inline-flex items-center gap-1"
                >
                  {social}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Services links */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-bold text-white/80 uppercase tracking-wider mb-4">Services</p>
            <ul className="space-y-2.5">
              {["BIM Management", "3D Modelling", "Clash Detection", "4D/5D BIM", "CDE Setup"].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-white/60 text-sm hover:text-accent transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors links */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-bold text-white/80 uppercase tracking-wider mb-4">Sectors</p>
            <ul className="space-y-2.5">
              {["Transport", "Energy", "Buildings", "Water"].map((item) => (
                <li key={item}>
                  <Link to="/sectors" className="text-white/60 text-sm hover:text-accent transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Accreditations */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold text-white/80 uppercase tracking-wider mb-4">Accreditations</p>
            <div className="flex flex-wrap gap-2">
              {["ISO 9001", "ISO 19650", "BIM Level 2", "Achilles UVDB", "CHAS"].map((acc) => (
                <span key={acc} className="px-3 py-1.5 border border-white/20 text-white/60 text-[11px] font-medium">
                  {acc}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/30">
        <div className="container-wide flex flex-col md:flex-row justify-between items-start md:items-center gap-3 py-6">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} IIES Ltd. 2026
          </p>
          <div className="flex gap-6 text-white/40 text-xs">
            <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms of Use</Link>
            <Link to="/cookies" className="hover:text-accent transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
