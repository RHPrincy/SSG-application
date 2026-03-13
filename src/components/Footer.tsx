const Footer = () => (
  <footer className="bg-navy border-t border-navy-light py-10">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
      <span className="font-semibold text-primary-foreground">
        Mak<span className="text-blue">.</span>Agency
      </span>
      <span>© {new Date().getFullYear()} Mak.Agency — Tous droits réservés</span>
    </div>
  </footer>
);

export default Footer;
