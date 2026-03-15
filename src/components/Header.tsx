import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Sectors", href: "#sectors" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${scrolled ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}>
        <div className="bg-foreground text-primary-foreground">
          <div className="container-wide flex items-center justify-end gap-6 h-8 text-[11px] tracking-wide">
            <a href="#about" className="hover:text-accent transition-colors">About IIES</a>
            <a href="#" className="hover:text-accent transition-colors">Careers</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "top-0 bg-background/95 backdrop-blur-xl shadow-[0_1px_0_0_hsl(var(--border))]"
            : "top-8 bg-transparent"
        }`}
      >
        <div className="container-wide flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="relative z-10 flex items-center gap-1">
            <span className="font-heading text-2xl lg:text-[1.7rem] font-bold tracking-tight text-foreground">
              IIES
            </span>
            <span className="w-2 h-2 rounded-full bg-accent mt-auto mb-1.5" />
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative px-4 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 group"
              >
                {item.label}
                <span className="absolute bottom-0.5 left-4 right-4 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-accent-foreground text-[13px] font-semibold hover:bg-foreground transition-colors duration-300 group"
            >
              Get in Touch
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center text-foreground"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background flex flex-col justify-center lg:hidden"
          >
            <nav className="container-wide flex flex-col gap-2">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-heading text-4xl font-bold text-foreground hover:text-accent transition-colors py-3 border-b border-border"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-6 inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold text-base self-start"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
