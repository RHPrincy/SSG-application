import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "/", isRoute: true },
  { label: "Services", href: "/services", isRoute: true },
  { label: "Cas d'usage", href: "/cas-usage", isRoute: true },
  { label: "Méthode", href: "/#methode" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-navy-light">
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="text-xl font-bold text-primary-foreground tracking-tight">
          Mak<span className="text-blue">.</span>Agency
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) =>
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
          <Button size="sm" asChild><a href="https://www.mak.agency/audit-ia">Audit IA gratuit</a></Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-primary-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy border-t border-navy-light px-6 pb-6 animate-fade-in">
          {navLinks.map((l) =>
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
          <Button size="sm" className="mt-2 w-full" asChild><a href="https://www.mak.agency/audit-ia" onClick={() => setOpen(false)}>Audit IA gratuit</a></Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
