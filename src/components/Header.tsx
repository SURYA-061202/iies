import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Plus, Minus, ArrowRight, Search } from "lucide-react";

interface MegaMenuGroup {
  heading: string;
  items: {label: string;href: string;children?: {label: string;href: string;}[];}[];
}

const megaMenuData: MegaMenuGroup[] = [
{
  heading: "SECTORS",
  items: [
  { label: "Transport", href: "/sectors" },
  { label: "Energy", href: "/sectors" },
  { label: "Buildings", href: "/sectors" },
  { label: "Water", href: "/sectors" }]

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
    { label: "Architectural Modelling", href: "/services/architectural" }]

  },
  {
    label: "BIM Management",
    href: "/services",
    children: [
    { label: "BIM Coordination", href: "/services" },
    { label: "EIR & BEP Creation", href: "/services" },
    { label: "CDE Management", href: "/services" }]

  },
  {
    label: "Clash Detection",
    href: "/services",
    children: [
    { label: "Automated Clash Review", href: "/services" },
    { label: "Coordination Workshops", href: "/services" },
    { label: "Audit Reports", href: "/services" }]

  },
  {
    label: "BIM Staffing",
    href: "/services/staffing",
    children: [
    { label: "Resource Deployment", href: "/services/staffing" },
    { label: "Talent Solutions", href: "/services/staffing" },
    { label: "Technical Vetting", href: "/services/staffing" }]

  },
  { label: "Digital Delivery", href: "/services" }]

}];


const primaryNav = [
{ label: "Projects", href: "/projects" },
{ label: "Services", href: "/services", megaGroup: "SERVICES" },
{ label: "Sectors", href: "/sectors", megaGroup: "SECTORS" },
{ label: "About", href: "/about" }];


const utilityNav = [
{ label: "Contact", href: "/contact" }];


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
    return () => {document.body.style.overflow = "";};
  }, [megaOpen, menuOpen]);

  const toggleExpand = (key: string) => {
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const closeAll = () => {
    setActiveMegaGroup(null);
    setMenuOpen(false);
    setExpandedItems({});
  };

  const isHomePage = location.pathname === "/";

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 border-b ${
          isHomePage 
            ? "bg-black/95 backdrop-blur-2xl border-white/5" 
            : "bg-white/95 backdrop-blur-2xl border-zinc-100 shadow-sm"
        } ${scrolled ? "top-0 shadow-lg" : "top-0"}`}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-24">
          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center group" onClick={closeAll}>
            <span className={`font-heading text-2xl tracking-tighter font-bold lg:text-5xl transition-colors duration-500 ${
              isHomePage ? "text-white" : "text-black"
            }`}>
              IIES
            </span>
          </Link>

          {/* Desktop primary nav */}
          <nav className="hidden lg:flex items-center gap-0">
            {primaryNav.map((item) => {
              const isActive = item.href === "/" ?
              location.pathname === "/" :
              location.pathname.startsWith(item.href);
              const hasMega = !!item.megaGroup;
              const isMegaOpen = activeMegaGroup === item.megaGroup;

              return (
                <div key={item.label} className="relative">
                  {hasMega ?
                  <button
                    onClick={() => {
                      if (isMegaOpen) {
                        setActiveMegaGroup(null);
                      } else {
                        setActiveMegaGroup(item.megaGroup!);
                        setMenuOpen(false);
                      }
                    }}
                    className={`flex items-center gap-2 px-6 py-2 text-[11px] uppercase tracking-[0.2em] font-bold transition-colors duration-300 relative ${
                      isMegaOpen || isActive 
                        ? "text-accent" 
                        : isHomePage ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-black"
                    }`}
                  >
                    {item.label}
                    <span className="relative w-3 h-3 flex items-center justify-center opacity-50">
                      <span className={`absolute w-3 h-[1px] bg-current transition-transform duration-300 ${isMegaOpen ? "rotate-0" : "rotate-0"}`} />
                      <span className={`absolute w-3 h-[1px] bg-current transition-transform duration-300 ${isMegaOpen ? "rotate-0" : "rotate-90"}`} />
                    </span>
                    {(isActive || isMegaOpen) &&
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-1 left-6 right-6 h-[2.5px] bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }} 
                      />
                    }
                  </button> :

                  <Link
                    to={item.href}
                    onClick={closeAll}
                    className={`px-6 py-2 text-[11px] uppercase tracking-[0.2em] font-bold transition-colors duration-300 relative ${
                      isActive 
                        ? "text-accent" 
                        : isHomePage ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-black"
                    }`}
                  >
                    {item.label}
                    {isActive &&
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-1 left-6 right-6 h-[2.5px] bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }} 
                      />
                    }
                  </Link>
                  }
                </div>);

            })}
          </nav>

          {/* Desktop utility nav */}
          <div className="hidden lg:flex items-center gap-8">
            {utilityNav.map((item) => {
              const isActive = item.href === "/" ?
              location.pathname === "/" :
              location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className={`text-[11px] uppercase tracking-[0.2em] font-bold transition-colors duration-300 relative ${
                  isActive 
                    ? "text-accent" 
                    : isHomePage ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>);
            })}
            <button
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                isHomePage 
                  ? "border-white/10 text-white/50 hover:text-white hover:border-white" 
                  : "border-zinc-200 text-zinc-400 hover:text-black hover:border-black"
              }`}
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => {setMenuOpen(!menuOpen);setActiveMegaGroup(null);}}
            className={`lg:hidden relative z-10 w-10 h-10 flex items-center justify-center ${
              isHomePage ? "text-white" : "text-black"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Accent line removed as per user request */}
      </header>

      {/* Desktop mega menu overlay */}
      <AnimatePresence>
        {megaOpen &&
        <motion.div
          className="fixed inset-0 z-40 hidden lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}>
          
            {/* Backdrop */}
            <div 
              className={`absolute inset-0 backdrop-blur-sm transition-colors duration-500 ${
                isHomePage ? "bg-black/60" : "bg-black/20"
              }`} 
              onClick={closeAll} 
            />
 
            {/* Panel */}
            <motion.div
            className={`relative border-b shadow-2xl transition-colors duration-500 mt-20 ${
              isHomePage 
                ? "bg-black border-white/10" 
                : "bg-white border-zinc-100"
            }`}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            
              <div className="container-wide py-16 lg:py-24 relative">
                {/* Top Right Close Button */}
                <div className="absolute top-8 right-8">
                  <button
                  onClick={closeAll}
                  className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-300 group/close ${
                    isHomePage 
                      ? "border-white/10 text-white/40 hover:text-white hover:border-white" 
                      : "border-zinc-100 text-zinc-400 hover:text-black hover:border-black"
                  }`}
                  aria-label="Close Menu">
                  
                    <X className="w-5 h-5 group-hover/close:rotate-90 transition-transform duration-300" />
                  </button>
                </div>

                <div className="flex gap-24 items-start max-w-6xl mx-auto">
                  {/* Left branding/category side */}
                  <div className="w-1/3">
                    <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}>
                    
                      <span className="inline-block text-[11px] font-bold tracking-[0.3em] uppercase text-accent mb-4">
                        Category
                      </span>
                      <h2 className={`font-heading text-6xl font-bold tracking-tighter mb-6 ${
                        isHomePage ? "text-white" : "text-black"
                      }`}>
                        {activeMegaGroup}
                      </h2>
                      <p className={`text-lg leading-relaxed max-w-xs ${
                        isHomePage ? "text-white/50" : "text-zinc-500"
                      }`}>
                        {activeMegaGroup === "SERVICES" ?
                      "Comprehensive BIM & Engineering solutions tailored for complex global projects." :
                      "Specialized infrastructure and building sectors where we deliver excellence."}
                      </p>
                    </motion.div>
                  </div>

                  {/* Right grid side */}
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                      {megaMenuData.
                    find((g) => g.heading === activeMegaGroup)?.
                    items.map((item, idx) => {
                      const hasChildren = item.children && item.children.length > 0;
                      return (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}>
                          
                              <div className={`group flex flex-col py-6 border-b transition-all duration-300 ${
                                isHomePage ? "border-white/10 hover:border-accent" : "border-zinc-100 hover:border-accent"
                              }`}>
                                <Link
                              to={item.href}
                              onClick={closeAll}
                              className="flex items-center justify-between mb-2">
                              
                                  <div className="flex items-center gap-3">
                                    <span className={`text-xl font-bold tracking-tight group-hover:text-accent transition-colors ${
                                      isHomePage ? "text-white" : "text-black"
                                    }`}>
                                      {item.label}
                                    </span>
                                    {hasChildren &&
                                <Plus className="w-3.5 h-3.5 text-accent/60 group-hover:text-accent group-hover:rotate-90 transition-all duration-500" strokeWidth={3} />
                                }
                                  </div>
                                  <ArrowRight className="w-5 h-5 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-accent" />
                                </Link>
                                
                                {hasChildren ?
                            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
                                    {item.children!.map((child) =>
                                <Link
                                key={child.label}
                                to={child.href}
                                onClick={closeAll}
                                className={`text-[13px] hover:text-accent transition-colors flex items-center gap-1.5 ${
                                  isHomePage ? "text-white/50" : "text-zinc-500"
                                }`}>
                                
                                        <span className={`w-1 h-1 rounded-full transition-colors ${
                                          isHomePage ? "bg-white/20 group-hover:bg-accent/30" : "bg-zinc-200 group-hover:bg-accent/30"
                                        }`} />
                                        {child.label}
                                      </Link>
                              )}
                                  </div> :

                            <span className={`text-sm transition-colors ${
                              isHomePage ? "text-white/40 group-hover:text-white/60" : "text-zinc-400 group-hover:text-zinc-600"
                            }`}>
                                    Explore our expertise in {item.label.toLowerCase()}
                                  </span>
                            }
                              </div>
                            </motion.div>);

                    })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen &&
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-0 z-40 lg:hidden overflow-y-auto pt-20 transition-colors duration-500 ${
            isHomePage ? "bg-black" : "bg-white"
          }`}>
          
            <div className="container-wide py-8">
              <button
              onClick={() => {setMenuOpen(!menuOpen);setActiveMegaGroup(null);}}
              className={`absolute top-5 right-5 w-10 h-10 flex items-center justify-center ${
                isHomePage ? "text-white" : "text-black"
              }`}
              aria-label="Toggle menu">
              
                <X size={22} />
              </button>

              {/* Primary nav links */}
              {primaryNav.filter((n) => !n.megaGroup).map((item, i) => {
              const isActive = item.href === "/" ?
              location.pathname === "/" :
              location.pathname.startsWith(item.href);
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}>
                  
                    <Link
                    to={item.href}
                    onClick={closeAll}
                    className={`block font-heading text-2xl font-bold transition-colors py-4 border-b ${
                    isHomePage ? "border-white/10" : "border-zinc-100"
                    } ${
                    isActive ? "text-accent" : isHomePage ? "text-white hover:text-accent" : "text-black hover:text-accent"}`
                    }>
                    
                      {item.label}
                    </Link>
                  </motion.div>);

            })}

              {/* Mega menu groups inline on mobile */}
              {megaMenuData.map((group, gi) =>
            <motion.div
              key={group.heading}
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + gi * 0.1 }}>
              
                  <h3 className={`font-heading text-[11px] font-bold tracking-[0.2em] uppercase mb-4 ${
                    isHomePage ? "text-white/40" : "text-zinc-400"
                  }`}>
                    {group.heading}
                  </h3>
                  <div className="space-y-0">
                    {group.items.map((item) => {
                  const key = `mob-${group.heading}-${item.label}`;
                  const isOpen = expandedItems[key];
                  const hasChildren = item.children && item.children.length > 0;

                  return (
                    <div key={item.label} className={`border-b ${isHomePage ? "border-white/10" : "border-zinc-100"}`}>
                          <button
                        onClick={() => {
                          if (hasChildren) {
                            toggleExpand(key);
                          } else {
                            closeAll();
                          }
                        }}
                        className={`w-full flex items-center justify-between py-3.5 text-left transition-colors duration-200 ${
                        isOpen ? "text-accent" : isHomePage ? "text-white" : "text-black"}`
                        }>
                        
                              {hasChildren ?
                        <span className="text-base font-medium">{item.label}</span> :

                        <Link to={item.href} className="text-base font-medium w-full" onClick={closeAll}>
                                  {item.label}
                                </Link>
                        }
                            {hasChildren && (
                        isOpen ? <Minus className={`w-4 h-4 ${isHomePage ? "text-white/40" : "text-zinc-400"}`} /> : <Plus className={`w-4 h-4 ${isHomePage ? "text-white/40" : "text-zinc-400"}`} />)
                        }
                          </button>

                          <AnimatePresence>
                            {isOpen && hasChildren &&
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden">
                          
                                <div className="pl-4 pb-3 space-y-1">
                                  {item.children!.map((child) =>
                            <Link
                              key={child.label}
                              to={child.href}
                              onClick={closeAll}
                              className={`block py-1.5 text-sm hover:text-accent transition-colors ${
                                isHomePage ? "text-white/50" : "text-zinc-500"
                              }`}>
                              
                                      {child.label}
                                    </Link>
                            )}
                                </div>
                              </motion.div>
                        }
                          </AnimatePresence>
                        </div>);

                })}
                  </div>
                </motion.div>
            )}

              {/* CTA */}
              <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}>
              
                <Link
                to="/contact"
                onClick={closeAll}
                className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-bold text-[11px] uppercase tracking-widest">
                
                  Get in Touch
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </>);

};

export default Header;