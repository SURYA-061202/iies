const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <span className="font-display text-3xl font-black tracking-tighter">IIES</span>
            <p className="text-background/50 text-sm mt-4 max-w-[35ch] leading-relaxed">
              Infrastructure & Integrated Engineering Services. Engineering the UK's critical infrastructure.
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Sectors</p>
            <ul className="space-y-2 text-background/50 text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">Transport</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Energy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Buildings</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Water</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Company</p>
            <ul className="space-y-2 text-background/50 text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">News</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-widest font-bold mb-4">Accreditations</p>
            <div className="flex flex-wrap gap-3">
              {["ISO 9001", "ISO 14001", "ISO 45001", "Achilles UVDB", "CHAS"].map((acc) => (
                <span key={acc} className="px-3 py-1.5 border border-background/20 text-background/50 text-xs font-mono">
                  {acc}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-background/30 text-xs">
            © 2024 IIES Ltd. All rights reserved. Registered in England & Wales.
          </p>
          <div className="flex gap-6 text-background/30 text-xs">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Modern Slavery Statement</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
