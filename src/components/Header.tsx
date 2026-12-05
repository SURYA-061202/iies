import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

interface MegaMenuGroup {
  heading: string;
  items: {label: string;href: string;children?: {label: string;href: string;desc?: string;}[];}[];
}

const megaMenuData: MegaMenuGroup[] = [
{
  heading: "SECTORS",
  items: [
  { label: "Buildings", href: "/sectors/buildings" },
  { label: "Transport", href: "/sectors/transport" },
  { label: "Energy", href: "/sectors/energy" },
  { label: "Water", href: "/sectors/water" }]
},
{
  heading: "SERVICES",
  items: [
  {
    label: "BIM Services",
    href: "/services",
    children: [
    { label: "BIM Design (LOD 300)", desc: "LOD Development & 3D Modelling", href: "/services/bim/lod-300-modelling" },
    { label: "BIM Construction (LOD 400)", desc: "Fabrication-ready Modelling", href: "/services/bim/lod-400-modelling" },
    { label: "4D Scheduling", desc: "Visual Construction Sequencing", href: "/services/bim/4d-scheduling" },
    { label: "Scan to BIM", desc: "Point Cloud Processing", href: "/services/bim/scan-to-bim" },
    { label: "BIM Staffing", desc: "Expert BIM Outsourcing & Staffing", href: "/services/staffing" }]
  },
  {
    label: "3D Modelling",
    href: "/services/modelling",
    children: [
    { label: "Structural Modelling", href: "/services/structural" },
    { label: "MEP Modelling", href: "/services/mep" },
    { label: "Architectural Modelling", href: "/services/architectural" }]
  },
  {
    label: "Information Management",
    href: "/services/iso-19650",
    children: [
    { label: "ISO 19650 Protocols", href: "/services/iso-19650" },
    { label: "EIR & BEP Creation", href: "/services/eir-bep" }]
  },
  {
    label: "Clash Detection",
    href: "/services/automated-clash",
    children: [
    { label: "Automated Review", href: "/services/automated-clash" },
    { label: "Coordination", href: "/services/coordination-workshops" }]
  },
  {
    label: "BIM Staffing",
    href: "/services/staffing",
    children: [
    { label: "Resource Deployment", href: "/services/staffing" },
    { label: "Technical Vetting", href: "/services/staffing" }]
  },
  {
    label: "Project Controls",
    href: "/services/bim-4d-scheduling",
    children: [
    { label: "4D Scheduling", href: "/services/bim-4d-scheduling" },
    { label: "5D Cost Management", href: "/services/bim-5d-cost" }]
  },
  {
    label: "Data & Systems",
    href: "/services/cobie-delivery",
    children: [
    { label: "COBie Delivery", href: "/services/cobie-delivery" },
    { label: "CDE Management", href: "/services/cde-setup" }]
  }]
}];


const primaryNav = [
  { label: "Services", href: "/services", megaGroup: "SERVICES" },
  { label: "Sectors", href: "/sectors", megaGroup: "SECTORS" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" }
];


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

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 border-b bg-background/95 backdrop-blur-2xl border-border ${scrolled ? "top-0 shadow-lg" : "top-0"}`}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-24">
          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center group" onClick={closeAll}>
            <span className="font-heading text-2xl tracking-tighter font-bold lg:text-5xl text-foreground">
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
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    <motion.div
                      animate={{ rotate: isMegaOpen ? 180 : 0 }}
                      className="ml-2 flex items-center justify-center"
                    >
                      {isMegaOpen ? (
                        <div className="w-3 h-[1.5px] bg-accent" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-accent" strokeWidth={2.5} />
                      )}
                    </motion.div>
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
                        : "text-muted-foreground hover:text-foreground"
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
                    : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>);
            })}
          </div>

          <button
            onClick={() => {setMenuOpen(!menuOpen);setActiveMegaGroup(null);}}
            className="lg:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-foreground"
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-[1.5px] bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
            <span className={`w-5 h-[1.5px] bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[4px]" : ""}`} />
          </button>
        </div>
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
          
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={closeAll} />
 
            <motion.div
            className="relative border-b bg-background border-border mt-20"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            
              <div className="container-wide py-16 lg:py-24 relative">
                <div className="absolute top-8 right-8">
                  <button
                  onClick={closeAll}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300 group/close"
                  aria-label="Close Menu">
                    <span className="relative w-4 h-4 flex items-center justify-center">
                      <span className="absolute w-4 h-[1.5px] bg-current rotate-45" />
                      <span className="absolute w-4 h-[1.5px] bg-current -rotate-45" />
                    </span>
                  </button>
                </div>

                <div className="flex gap-24 items-start max-w-6xl mx-auto">
                  <div className="w-1/3">
                    <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}>
                      <span className="inline-block text-[11px] font-bold tracking-[0.3em] uppercase text-accent mb-4">
                        Category
                      </span>
                      <h2 className="font-heading text-6xl font-bold tracking-tighter mb-6 text-foreground">
                        {activeMegaGroup}
                      </h2>
                      <p className="text-lg leading-relaxed max-w-xs text-muted-foreground">
                        {activeMegaGroup === "SERVICES" ?
                      "Comprehensive BIM & Engineering solutions tailored for complex global projects." :
                      "Specialized infrastructure and building sectors where we deliver excellence."}
                      </p>
                    </motion.div>
                  </div>

                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                      {megaMenuData.
                    find((g) => g.heading === activeMegaGroup)?.
                    items?.map((item, idx) => {
                      const hasChildren = item.children && item.children.length > 0;
                      const isExpanded = !!expandedItems[item.label];
                      return (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}>
                              <div className={`group flex flex-col py-6 border-b border-border transition-all duration-300 ${isExpanded ? 'bg-accent/5 px-6 -mx-6' : 'hover:border-accent'}`}>
                                {hasChildren ? (
                                  <button
                                    onClick={() => toggleExpand(item.label)}
                                    className="flex items-center justify-between w-full group/head"
                                  >
                                    <span className={`text-sm font-black uppercase tracking-[0.2em] transition-colors ${isExpanded ? 'text-accent' : 'text-foreground group-hover/head:text-accent'}`}>
                                      {item.label}
                                    </span>
                                    {isExpanded ? (
                                      <div className="w-4 h-[1.5px] bg-accent" />
                                    ) : (
                                      <Plus className="w-4 h-4 text-accent/60 group-hover/head:text-accent transition-all duration-300" strokeWidth={2.5} />
                                    )}
                                  </button>
                                ) : (
                                  <Link
                                    to={item.href}
                                    onClick={closeAll}
                                    className="flex items-center w-full group/head"
                                  >
                                    <span className="text-sm font-black uppercase tracking-[0.2em] transition-colors text-foreground group-hover/head:text-accent">
                                      {item.label}
                                    </span>
                                  </Link>
                                )}
                                
                                <AnimatePresence>
                                  {isExpanded && hasChildren && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                      className="overflow-hidden"
                                    >
                                      <div className="flex flex-col gap-y-3 mt-6 pb-2">
                                        {item.children!.map((child) => (
                                          <Link
                                            key={child.label}
                                            to={child.href}
                                            onClick={closeAll}
                                            className="text-[13px] font-black uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors flex items-center gap-3 group/sub"
                                          >
                                            <span className="w-1.5 h-[1.5px] bg-border group-hover/sub:w-3 group-hover/sub:bg-accent transition-all duration-300 self-start mt-[0.6em] shrink-0" />
                                            <span className="flex flex-col gap-1">
                                              {child.label}
                                              {child.desc &&
                                              <span className="text-[10px] font-bold tracking-[0.15em] text-muted-foreground/60 group-hover/sub:text-accent/70 transition-colors">
                                                  {child.desc}
                                                </span>
                                              }
                                            </span>
                                          </Link>
                                        ))}
                                        <Link
                                          to={item.href}
                                          onClick={closeAll}
                                          className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent/60 hover:text-accent mt-4 flex items-center gap-2"
                                        >
                                          View Category Overview →
                                        </Link>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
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
          className="fixed inset-0 z-40 lg:hidden overflow-y-auto pt-20 bg-background">
          
            <div className="container-wide py-8">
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
                    className={`block font-heading text-2xl font-bold transition-colors py-4 border-b border-border ${
                    isActive ? "text-accent" : "text-foreground"
                    }`}>
                      {item.label}
                    </Link>
                  </motion.div>);
              })}

              {megaMenuData.map((group) =>
              <div key={group.heading} className="mt-6">
                  <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-accent mb-4">
                    {group.heading}
                  </p>
                  {group.items.map((item) => {
                  const hasChildren = item.children && item.children.length > 0;
                  const isExpanded = expandedItems[item.label];
                  return (
                    <div key={item.label} className="border-b border-border">
                        {hasChildren ?
                      <>
                              <button
                            onClick={() => toggleExpand(item.label)}
                            className="w-full flex items-center justify-between py-4 text-foreground font-heading text-lg font-bold">
                                {item.label}
                                <motion.div
                                  animate={{ rotate: isExpanded ? 45 : 0 }}
                                  className="text-accent"
                                >
                                  <Plus className="w-5 h-5" strokeWidth={2.5} />
                                </motion.div>
                              </button>
                              <AnimatePresence>
                                {isExpanded &&
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden">
                                    <div className="pl-4 pb-4 space-y-3">
                                      {item.children!.map((child) =>
                                  <Link
                                    key={child.label}
                                    to={child.href}
                                    onClick={closeAll}
                                    className="block text-muted-foreground text-sm hover:text-accent transition-colors">
                                          {child.label}
                                          {child.desc &&
                                    <span className="block text-xs text-muted-foreground/60 mt-0.5">{child.desc}</span>
                                    }
                                        </Link>
                                  )}
                                    </div>
                                  </motion.div>
                            }
                              </AnimatePresence>
                            </> :

                      <Link
                          to={item.href}
                          onClick={closeAll}
                          className="block py-4 text-foreground font-heading text-lg font-bold hover:text-accent transition-colors">
                            {item.label}
                          </Link>
                      }
                      </div>);
                  })}
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-border">
                {utilityNav.map((item) =>
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className="block font-heading text-2xl font-bold text-foreground py-4 hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </>
  );
};

export default Header;
