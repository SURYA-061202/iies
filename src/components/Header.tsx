import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Sectors", href: "#sectors" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" }];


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


      {/* Main nav */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-700 ${scrolled ?
          "top-0 bg-background/80 backdrop-blur-2xl shadow-[0_1px_0_0_hsl(var(--border))]" :
          "top-0 bg-transparent"}`
        }>

        <div className="container-wide flex items-center justify-between h-20 border-white">
          <a href="#" className="relative z-10 flex items-center gap-2 group">
            <div className="flex items-center transition-all duration-700 ease-out">
              <span className="font-heading text-2xl lg:text-3xl font-bold tracking-tighter text-foreground">
                IIES
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              <a
                key={item.label}
                href={item.href}
                className="relative px-5 py-2 text-[12px] uppercase tracking-widest font-semibold text-muted-foreground hover:text-foreground transition-all duration-300 group">

                {item.label}
                <span className="absolute bottom-0 left-5 right-5 h-[1.5px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </a>
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-primary-foreground text-[11px] uppercase tracking-[0.15em] font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-500 group shadow-xl shadow-primary/10">

              Get in Touch
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-10 w-12 h-12 flex items-center justify-center text-foreground"
            aria-label="Toggle menu">

            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen &&
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background flex flex-col justify-center lg:hidden">

            <nav className="container-wide flex flex-col gap-2">
              {navItems.map((item, i) =>
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-heading text-4xl font-bold text-foreground hover:text-accent transition-colors py-3 border-b border-border"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}>

                  {item.label}
                </motion.a>
              )}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-6 inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold text-base self-start"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}>

                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </nav>
          </motion.div>
        }
      </AnimatePresence>
    </>);

};

export default Header;