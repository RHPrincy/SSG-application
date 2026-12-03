import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

const serviceSubLinks = [
  { label: "Architecture Digitale & IA", href: "/services/architecture-digitale-ia" },
  { label: "Audit IA", href: "/services/audit-ia" },
  { label: "Automatisation de processus", href: "/services/automatisation-processus" },
  { label: "Agents IA métier", href: "/services/agents-ia" },
  { label: "Base de connaissances (RAG)", href: "/services/base-connaissance-ia" },
  { label: "Prototypes & MVP IA", href: "/services/mvp-ia" },
  { label: "Intégrations outils", href: "/services/integrations" },
  { label: "Calcul de votre ROI", href: "/calcul-roi" },
];

const navLinks = [
  { label: "Accueil", href: "/", isRoute: true },
  { label: "Cas d'usage", href: "/cas-usage", isRoute: true },
  { label: "Blog", href: "/blog", isRoute: true },
  { label: "Méthode", href: "/#methode" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-navy-light">
      <div className="container flex items-center justify-between h-16">
        <a href="/" className="text-xl font-bold text-primary-foreground tracking-tight">
          Mak<span className="text-blue">.</span>Agency
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm text-gray-400 hover:text-primary-foreground transition-colors">
            Accueil
          </Link>

          {/* Services dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-primary-foreground transition-colors"
            >
              Services
              <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 rounded-xl bg-navy border border-navy-light shadow-xl py-2 animate-fade-in">
                <Link
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-navy-light/50 transition-colors"
                >
                  Tous les services
                </Link>
                <div className="h-px bg-navy-light mx-3 my-1" />
                {serviceSubLinks.map((s) => (
                  <Link
                    key={s.href}
                    to={s.href}
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-400 hover:text-primary-foreground hover:bg-navy-light/50 transition-colors"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(1).map((l) =>
            l.isRoute ? (
              <Link key={l.label} to={l.href} className="text-sm text-gray-400 hover:text-primary-foreground transition-colors">
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} className="text-sm text-gray-400 hover:text-primary-foreground transition-colors">
                {l.label}
              </a>
            )
          )}
          <Button size="sm" asChild>
            <a href="https://www.mak.agency/audit-ia">Audit IA gratuit</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy border-t border-navy-light px-6 pb-6 animate-fade-in">
          <Link to="/" onClick={() => setOpen(false)} className="block py-3 text-sm text-gray-400 hover:text-primary-foreground transition-colors">
            Accueil
          </Link>

          {/* Mobile services accordion */}
          <button
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            className="flex items-center justify-between w-full py-3 text-sm text-gray-400 hover:text-primary-foreground transition-colors"
          >
            Services
            <ChevronDown size={14} className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
          </button>
          {mobileServicesOpen && (
            <div className="pl-4 border-l border-navy-light ml-2 mb-2 animate-fade-in">
              <Link to="/services" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold text-primary-foreground">
                Tous les services
              </Link>
              {serviceSubLinks.map((s) => (
                <Link
                  key={s.href}
                  to={s.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-sm text-gray-400 hover:text-primary-foreground transition-colors"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          )}

          {navLinks.slice(1).map((l) =>
            l.isRoute ? (
              <Link key={l.label} to={l.href} onClick={() => setOpen(false)} className="block py-3 text-sm text-gray-400 hover:text-primary-foreground transition-colors">
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-sm text-gray-400 hover:text-primary-foreground transition-colors">
                {l.label}
              </a>
            )
          )}
          <Button size="sm" className="mt-2 w-full" asChild>
            <a href="https://www.mak.agency/audit-ia" onClick={() => setOpen(false)}>Audit IA gratuit</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
