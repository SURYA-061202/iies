import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = ["Services", "Sectors", "Projects", "About", "Contact"];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-foreground/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="font-display text-2xl md:text-3xl font-black tracking-tighter text-foreground">
          IIES
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm uppercase tracking-widest font-medium text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <motion.button
            whileTap={{ x: 2, y: 2 }}
            className="px-6 py-3 bg-foreground text-background border-2 border-foreground hover:bg-accent hover:border-accent transition-colors duration-200 uppercase tracking-widest font-bold text-xs shadow-brutal-sm"
          >
            Get in Touch
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-foreground"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden overflow-hidden bg-background border-b border-foreground/10"
          >
            <nav className="flex flex-col px-6 py-8 gap-6">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg uppercase tracking-widest font-bold text-foreground"
                >
                  {item}
                </a>
              ))}
              <motion.button
                whileTap={{ x: 2, y: 2 }}
                className="mt-4 px-6 py-4 bg-foreground text-background border-2 border-foreground uppercase tracking-widest font-bold text-sm shadow-brutal-sm w-full"
              >
                Get in Touch
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
