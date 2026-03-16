import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Plus, Minus, ArrowRight, Search } from "lucide-react";

interface MegaMenuGroup {
  heading: string;
  items: { label: string; href: string; children?: { label: string; href: string }[] }[];
}

const megaMenuData: MegaMenuGroup[] = [
  {
    heading: "SECTORS",
    items: [
      {
        label: "Transport",
        href: "#sectors",
        children: [
          { label: "Highways & Roads", href: "#sectors" },
          { label: "Rail & Metro", href: "#sectors" },
          { label: "Bridges & Tunnels", href: "#sectors" },
          { label: "Aviation", href: "#sectors" },
        ],
      },
      { label: "Energy", href: "#sectors", children: [
        { label: "Nuclear", href: "#sectors" },
        { label: "Renewables", href: "#sectors" },
        { label: "Power Networks", href: "#sectors" },
      ]},
      { label: "Buildings", href: "#sectors", children: [
        { label: "Commercial", href: "#sectors" },
        { label: "Healthcare", href: "#sectors" },
        { label: "Education", href: "#sectors" },
      ]},
      { label: "Water", href: "#sectors", children: [
        { label: "Water Treatment", href: "#sectors" },
        { label: "Flood Defence", href: "#sectors" },
        { label: "Drainage Networks", href: "#sectors" },
      ]},
    ],
  },
  {
    heading: "KEY SERVICES",
    items: [
      { label: "3D Modelling", href: "#services", children: [
        { label: "Structural Modelling", href: "#services" },
        { label: "MEP Modelling", href: "#services" },
        { label: "Architectural Modelling", href: "#services" },
      ]},
      { label: "BIM Management", href: "#services" },
      { label: "Clash Detection", href: "#services" },
      { label: "4D & 5D BIM", href: "#services" },
      { label: "Digital Delivery", href: "#services" },
    ],
  },
];

const primaryNav = [
  { label: "Projects", href: "#projects" },
  { label: "Markets & Services", href: "#services", hasMega: true },
  { label: "About Us", href: "#about" },
];

const utilityNav = [
  { label: "News", href: "#" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when overlays open
  useEffect(() => {
    document.body.style.overflow = megaOpen || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [megaOpen, menuOpen]);

  const toggleExpand = (key: string) => {
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const closeAll = () => {
    setMegaOpen(false);
    setMenuOpen(false);
    setExpandedItems({});
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "top-0 bg-background/95 backdrop-blur-2xl shadow-[0_1px_0_0_hsl(var(--border))]"
            : "top-0 bg-transparent"
        }`}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="relative z-10 flex items-center group" onClick={closeAll}>
            <span className="font-heading text-2xl lg:text-[1.6rem] font-bold tracking-tighter text-foreground">
              IIES
            </span>
          </a>

          {/* Desktop primary nav */}
          <nav className="hidden lg:flex items-center gap-0">
            {primaryNav.map((item) => (
              <div key={item.label} className="relative">
                {item.hasMega ? (
                  <button
                    onClick={() => { setMegaOpen(!megaOpen); setMenuOpen(false); }}
                    className={`flex items-center gap-2 px-5 py-2 text-[12px] uppercase tracking-[0.15em] font-semibold transition-colors duration-300 ${
                      megaOpen ? "text-accent" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    <span className="relative w-4 h-4 flex items-center justify-center">
                      <span className={`absolute w-3 h-[1.5px] bg-current transition-transform duration-300 ${megaOpen ? "rotate-0" : "rotate-0"}`} />
                      <span className={`absolute w-3 h-[1.5px] bg-current transition-transform duration-300 ${megaOpen ? "rotate-0" : "rotate-90"}`} />
                    </span>
                  </button>
                ) : (
                  <a
                    href={item.href}
                    onClick={closeAll}
                    className="px-5 py-2 text-[12px] uppercase tracking-[0.15em] font-semibold text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop utility nav */}
          <div className="hidden lg:flex items-center gap-6">
            {utilityNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeAll}
                className="text-[12px] uppercase tracking-[0.12em] font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
            <button
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => { setMenuOpen(!menuOpen); setMegaOpen(false); }}
            className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center text-foreground"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Accent line under header */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="h-[2px] bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.4 }}
              style={{ transformOrigin: "left" }}
            />
          )}
        </AnimatePresence>
      </header>

      {/* Desktop mega menu overlay */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            className="fixed inset-0 z-40 hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={closeAll} />

            {/* Panel */}
            <motion.div
              className="relative bg-card border-b border-border mt-20 shadow-2xl"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="container-wide py-12 md:py-16">
                <div className="flex items-start justify-between">
                  <div className="grid grid-cols-2 gap-20 flex-1">
                    {megaMenuData.map((group) => (
                      <div key={group.heading}>
                        <h3 className="font-heading text-sm font-bold tracking-[0.2em] uppercase text-foreground mb-8">
                          {group.heading}
                        </h3>
                        <div className="space-y-0">
                          {group.items.map((item) => {
                            const key = `${group.heading}-${item.label}`;
                            const isOpen = expandedItems[key];
                            const hasChildren = item.children && item.children.length > 0;

                            return (
                              <div key={item.label} className="border-b border-border/50">
                                <button
                                  onClick={() => {
                                    if (hasChildren) {
                                      toggleExpand(key);
                                    } else {
                                      closeAll();
                                      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                                    }
                                  }}
                                  className={`w-full flex items-center justify-between py-4 group/item text-left transition-colors duration-300 ${
                                    isOpen ? "text-accent" : "text-foreground hover:text-accent"
                                  }`}
                                >
                                  <span className="text-base font-medium tracking-tight">
                                    {item.label}
                                  </span>
                                  {hasChildren && (
                                    <span className="w-5 h-5 flex items-center justify-center text-muted-foreground group-hover/item:text-accent transition-colors">
                                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </span>
                                  )}
                                </button>

                                <AnimatePresence>
                                  {isOpen && hasChildren && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.25, ease: "easeInOut" }}
                                      className="overflow-hidden"
                                    >
                                      <div className="pl-4 pb-4 space-y-1">
                                        {item.children!.map((child) => (
                                          <a
                                            key={child.label}
                                            href={child.href}
                                            onClick={closeAll}
                                            className="block py-1.5 text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                                          >
                                            {child.label}
                                          </a>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Close button */}
                  <button
                    onClick={closeAll}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300 ml-12 shrink-0"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background lg:hidden overflow-y-auto pt-20"
          >
            <div className="container-wide py-8">
              {/* Primary nav links */}
              {primaryNav.filter((n) => !n.hasMega).map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={closeAll}
                  className="block font-heading text-2xl font-bold text-foreground hover:text-accent transition-colors py-4 border-b border-border/50"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                >
                  {item.label}
                </motion.a>
              ))}

              {/* Mega menu groups inline on mobile */}
              {megaMenuData.map((group, gi) => (
                <motion.div
                  key={group.heading}
                  className="mt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 + gi * 0.1 }}
                >
                  <h3 className="font-heading text-[11px] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4">
                    {group.heading}
                  </h3>
                  <div className="space-y-0">
                    {group.items.map((item) => {
                      const key = `mob-${group.heading}-${item.label}`;
                      const isOpen = expandedItems[key];
                      const hasChildren = item.children && item.children.length > 0;

                      return (
                        <div key={item.label} className="border-b border-border/40">
                          <button
                            onClick={() => {
                              if (hasChildren) {
                                toggleExpand(key);
                              } else {
                                closeAll();
                                document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                              }
                            }}
                            className={`w-full flex items-center justify-between py-3.5 text-left transition-colors duration-200 ${
                              isOpen ? "text-accent" : "text-foreground"
                            }`}
                          >
                            <span className="text-base font-medium">{item.label}</span>
                            {hasChildren && (
                              isOpen ? <Minus className="w-4 h-4 text-muted-foreground" /> : <Plus className="w-4 h-4 text-muted-foreground" />
                            )}
                          </button>

                          <AnimatePresence>
                            {isOpen && hasChildren && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-4 pb-3 space-y-1">
                                  {item.children!.map((child) => (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      onClick={closeAll}
                                      className="block py-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
                                    >
                                      {child.label}
                                    </a>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}

              {/* CTA */}
              <motion.a
                href="#contact"
                onClick={closeAll}
                className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-bold text-[11px] uppercase tracking-widest"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
