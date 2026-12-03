import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-navy border-t border-navy-light py-10">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
      <span className="font-semibold text-primary-foreground">
        Mak<span className="text-blue">.</span>Agency Madagascar
      </span>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
        <Link to="/blog" className="hover:text-primary-foreground transition-colors">Blog</Link>
        <span className="hidden md:inline text-navy-light">|</span>
        <Link to="/mentions-legales" className="hover:text-primary-foreground transition-colors">
          Mentions légales
        </Link>
        <span className="hidden md:inline text-navy-light">|</span>
        <Link to="/politique-confidentialite" className="hover:text-primary-foreground transition-colors">
          Confidentialité
        </Link>
        <span className="hidden md:inline text-navy-light">|</span>
        <Link to="/cgv" className="hover:text-primary-foreground transition-colors">
          CGV
        </Link>
        <span className="hidden md:inline text-navy-light">|</span>
        <Link to="/cgu" className="hover:text-primary-foreground transition-colors">
          CGU
        </Link>
        <span className="hidden md:inline text-navy-light">|</span>
        <span>© {new Date().getFullYear()} Mak.Agency — Tous droits réservés</span>
      </div>
    </div>
  </footer>
);

export default Footer;
