import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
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
      { label: "Transport", href: "/sectors" },
      { label: "Energy", href: "/sectors" },
      { label: "Buildings", href: "/sectors" },
      { label: "Water", href: "/sectors" },
    ],
  },
  {
    heading: "SERVICES",
    items: [
      {
        label: "3D Modelling",
        href: "/services",
        children: [
          { label: "Structural Modelling", href: "/services/structural" },
          { label: "MEP Modelling", href: "/services/mep" },
          { label: "Architectural Modelling", href: "/services/architectural" },
        ],
      },
      {
        label: "BIM Management",
        href: "/services",
        children: [
          { label: "BIM Coordination", href: "/services" },
          { label: "EIR & BEP Creation", href: "/services" },
          { label: "CDE Management", href: "/services" },
        ],
      },
      {
        label: "Clash Detection",
        href: "/services",
        children: [
          { label: "Automated Clash Review", href: "/services" },
          { label: "Coordination Workshops", href: "/services" },
          { label: "Audit Reports", href: "/services" },
        ],
      },
      {
        label: "BIM Staffing",
        href: "/services/staffing",
        children: [
          { label: "Resource Deployment", href: "/services/staffing" },
          { label: "Talent Solutions", href: "/services/staffing" },
          { label: "Technical Vetting", href: "/services/staffing" },
        ],
      },
      { label: "Digital Delivery", href: "/services" },
    ],
  },
];

const primaryNav = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services", megaGroup: "SERVICES" },
  { label: "Sectors", href: "/sectors", megaGroup: "SECTORS" },
  { label: "About", href: "/about" },
];

const utilityNav = [
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMegaGroup, setActiveMegaGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const location = useLocation();

  const megaOpen = !!activeMegaGroup;

  useEffect(() => {
    closeAll();
  }, [location.pathname]);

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
    setActiveMegaGroup(null);
    setMenuOpen(false);
    setExpandedItems({});
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 bg-foreground/95 backdrop-blur-2xl border-b border-primary-foreground/10 ${
          scrolled
            ? "top-0 shadow-sm"
            : "top-0"
        }`}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center group" onClick={closeAll}>
            <span className="font-heading text-2xl lg:text-[1.6rem] font-bold tracking-tighter text-primary-foreground">
              IIES
            </span>
          </Link>

          {/* Desktop primary nav */}
          <nav className="hidden lg:flex items-center gap-0">
            {primaryNav.map((item) => {
              const isActive = item.href === "/" 
                ? location.pathname === "/" 
                : location.pathname.startsWith(item.href);
              const hasMega = !!item.megaGroup;
              const isMegaOpen = activeMegaGroup === item.megaGroup;

              return (
                <div key={item.label} className="relative">
                  {hasMega ? (
                    <button
                      onClick={() => { 
                        if (isMegaOpen) {
                          setActiveMegaGroup(null);
                        } else {
                          setActiveMegaGroup(item.megaGroup!); 
                          setMenuOpen(false); 
                        }
                      }}
                      className={`flex items-center gap-2 px-5 py-2 text-[12px] uppercase tracking-[0.15em] font-semibold transition-colors duration-300 relative ${
                        isMegaOpen || isActive ? "text-accent" : "text-primary-foreground/70 hover:text-primary-foreground"
                      }`}
                    >
                      {item.label}
                      <span className="relative w-4 h-4 flex items-center justify-center">
                        <span className={`absolute w-3 h-[1.5px] bg-current transition-transform duration-300 ${isMegaOpen ? "rotate-0" : "rotate-0"}`} />
                        <span className={`absolute w-3 h-[1.5px] bg-current transition-transform duration-300 ${isMegaOpen ? "rotate-0" : "rotate-90"}`} />
                      </span>
                      {(isActive || isMegaOpen) && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute bottom-0 left-5 right-5 h-[2px] bg-accent"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={closeAll}
                      className={`px-5 py-2 text-[12px] uppercase tracking-[0.15em] font-semibold transition-colors duration-300 relative ${
                        isActive ? "text-accent" : "text-primary-foreground/70 hover:text-primary-foreground"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute bottom-0 left-5 right-5 h-[2px] bg-accent"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop utility nav */}
          <div className="hidden lg:flex items-center gap-6">
            {utilityNav.map((item) => {
              const isActive = item.href === "/" 
                ? location.pathname === "/" 
                : location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className={`text-[12px] uppercase tracking-[0.12em] font-medium transition-colors duration-300 relative ${
                    isActive ? "text-accent" : "text-primary-foreground/70 hover:text-primary-foreground"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUtility"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
            <button
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/70 hover:text-primary-foreground hover:border-primary-foreground transition-all duration-300"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => { setMenuOpen(!menuOpen); setActiveMegaGroup(null); }}
            className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center text-primary-foreground"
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
            <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={closeAll} />

            {/* Panel */}
            <motion.div
              className="relative bg-foreground border-b border-primary-foreground/10 mt-20 shadow-2xl"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="container-wide py-16 lg:py-24 relative">
                {/* Top Right Close Button */}
                <div className="absolute top-8 right-8">
                  <button 
                    onClick={closeAll}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/60 hover:text-primary-foreground hover:border-primary-foreground transition-all duration-300 group/close"
                    aria-label="Close Menu"
                  >
                    <X className="w-5 h-5 group-hover/close:rotate-90 transition-transform duration-300" />
                  </button>
                </div>

                <div className="flex gap-24 items-start max-w-6xl mx-auto">
                  {/* Left branding/category side */}
                  <div className="w-1/3">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1, duration: 0.6 }}
                    >
                      <span className="inline-block text-[11px] font-bold tracking-[0.3em] uppercase text-accent mb-4">
                        Category
                      </span>
                      <h2 className="font-heading text-6xl font-bold tracking-tighter text-primary-foreground mb-6">
                        {activeMegaGroup}
                      </h2>
                      <p className="text-primary-foreground/50 text-lg leading-relaxed max-w-xs">
                        {activeMegaGroup === "SERVICES" 
                          ? "Comprehensive BIM & Engineering solutions tailored for complex global projects."
                          : "Specialized infrastructure and building sectors where we deliver excellence."}
                      </p>
                    </motion.div>
                  </div>

                  {/* Right grid side */}
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                      {megaMenuData
                        .find((g) => g.heading === activeMegaGroup)
                        ?.items.map((item, idx) => {
                          const hasChildren = item.children && item.children.length > 0;
                          return (
                            <motion.div
                              key={item.label}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}
                            >
                              <div className="group flex flex-col py-6 border-b border-primary-foreground/10 hover:border-accent transition-all duration-300">
                                <Link
                                  to={item.href}
                                  onClick={closeAll}
                                  className="flex items-center justify-between mb-2"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-xl font-bold tracking-tight text-primary-foreground group-hover:text-accent transition-colors">
                                      {item.label}
                                    </span>
                                    {hasChildren && (
                                      <Plus className="w-3.5 h-3.5 text-accent/60 group-hover:text-accent group-hover:rotate-90 transition-all duration-500" strokeWidth={3} />
                                    )}
                                  </div>
                                  <ArrowRight className="w-5 h-5 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent" />
                                </Link>
                                
                                {hasChildren ? (
                                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                                    {item.children!.map((child) => (
                                      <Link
                                        key={child.label}
                                        to={child.href}
                                        onClick={closeAll}
                                        className="text-[13px] text-primary-foreground/50 hover:text-accent transition-colors flex items-center gap-1.5"
                                      >
                                        <span className="w-1 h-1 rounded-full bg-primary-foreground/20 group-hover:bg-accent/30 transition-colors" />
                                        {child.label}
                                      </Link>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="text-sm text-primary-foreground/40 group-hover:text-primary-foreground/60 transition-colors">
                                    Explore our expertise in {item.label.toLowerCase()}
                                  </span>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                    </div>
                  </div>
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
            className="fixed inset-0 z-40 bg-foreground lg:hidden overflow-y-auto pt-20"
          >
            <div className="container-wide py-8">
              <button
                onClick={() => { setMenuOpen(!menuOpen); setActiveMegaGroup(null); }}
                className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-primary-foreground"
                aria-label="Toggle menu"
              >
                <X size={22} />
              </button>

              {/* Primary nav links */}
              {primaryNav.filter((n) => !n.megaGroup).map((item, i) => {
                const isActive = item.href === "/" 
                  ? location.pathname === "/" 
                  : location.pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.25 }}
                  >
                    <Link
                      to={item.href}
                      onClick={closeAll}
                      className={`block font-heading text-2xl font-bold transition-colors py-4 border-b border-primary-foreground/10 ${
                        isActive ? "text-accent" : "text-primary-foreground hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mega menu groups inline on mobile */}
              {megaMenuData.map((group, gi) => (
                <motion.div
                  key={group.heading}
                  className="mt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 + gi * 0.1 }}
                >
                  <h3 className="font-heading text-[11px] font-bold tracking-[0.2em] uppercase text-primary-foreground/40 mb-4">
                    {group.heading}
                  </h3>
                  <div className="space-y-0">
                    {group.items.map((item) => {
                      const key = `mob-${group.heading}-${item.label}`;
                      const isOpen = expandedItems[key];
                      const hasChildren = item.children && item.children.length > 0;

                      return (
                        <div key={item.label} className="border-b border-primary-foreground/10">
                          <button
                              onClick={() => {
                                if (hasChildren) {
                                  toggleExpand(key);
                                } else {
                                  closeAll();
                                }
                              }}
                              className={`w-full flex items-center justify-between py-3.5 text-left transition-colors duration-200 ${
                                isOpen ? "text-accent" : "text-primary-foreground"
                              }`}
                            >
                              {hasChildren ? (
                                <span className="text-base font-medium">{item.label}</span>
                              ) : (
                                <Link to={item.href} className="text-base font-medium w-full" onClick={closeAll}>
                                  {item.label}
                                </Link>
                              )}
                            {hasChildren && (
                              isOpen ? <Minus className="w-4 h-4 text-primary-foreground/40" /> : <Plus className="w-4 h-4 text-primary-foreground/40" />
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
                                    <Link
                                      key={child.label}
                                      to={child.href}
                                      onClick={closeAll}
                                      className="block py-1.5 text-sm text-primary-foreground/50 hover:text-accent transition-colors"
                                    >
                                      {child.label}
                                    </Link>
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
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  to="/contact"
                  onClick={closeAll}
                  className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-bold text-[11px] uppercase tracking-widest"
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
