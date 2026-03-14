const Footer = () => {
  return (
    <footer className="bg-foreground text-background border-t border-background/5 py-12 md:py-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-4">
            <span className="font-display text-2xl font-black tracking-tight">IIES<span className="text-accent">.</span></span>
            <p className="text-background/40 text-sm mt-3 max-w-[30ch] leading-relaxed">
              BIM & Digital Engineering for the UK's critical infrastructure.
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-medium text-background/60 mb-3">Services</p>
            <ul className="space-y-1.5 text-background/40 text-sm">
              <li><a href="#services" className="hover:text-accent transition-colors">BIM Management</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">3D Modelling</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Clash Detection</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">CDE Setup</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-medium text-background/60 mb-3">Company</p>
            <ul className="space-y-1.5 text-background/40 text-sm">
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-accent transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs font-medium text-background/60 mb-3">Accreditations</p>
            <div className="flex flex-wrap gap-2">
              {["ISO 9001", "ISO 19650", "BIM Level 2", "Achilles UVDB", "CHAS"].map((acc) => (
                <span key={acc} className="px-2.5 py-1 border border-background/10 text-background/40 text-xs">
                  {acc}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/8 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-background/25 text-xs">
            © 2024 IIES Ltd. Registered in England & Wales.
          </p>
          <div className="flex gap-5 text-background/25 text-xs">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
