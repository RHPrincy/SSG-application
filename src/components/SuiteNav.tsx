import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FileEdit, Users, FileSearch, ClipboardList, FileText } from "lucide-react";

const items = [
  { to: "/generateur-fiche-poste", label: "Générateur de fiche de poste", icon: FileEdit },
  { to: "/evaluateur-cv", label: "Évaluateur de CV", icon: Users },
  { to: "/analyseur-cv", label: "Analyseur Multi-CV & LM", icon: FileSearch },
  { to: "/generateur-questions-entretien", label: "Générateur de Questions", icon: ClipboardList },
  { to: "/compte-rendu-entretien", label: "Compte-rendu d'entretien", icon: FileText },
];

interface SuiteNavProps {
  className?: string;
  onNavigate?: (to: string) => void;
}

const SuiteNav = ({ className = "", onNavigate }: SuiteNavProps) => {
  const { pathname } = useLocation();
  return (
    <div className={`flex flex-wrap gap-2 print:hidden ${className}`}>
      {items.map(({ to, label, icon: Icon }) => {
        const active = pathname === to;
        if (active) {
          return (
            <Button key={to} variant="default" size="sm" className="pointer-events-none">
              <Icon className="mr-2 h-4 w-4" />
              {label}
            </Button>
          );
        }
        return (
          <Link key={to} to={to} onClick={() => onNavigate?.(to)}>
            <Button variant="outline" size="sm">
              <Icon className="mr-2 h-4 w-4" />
              {label}
            </Button>
          </Link>
        );
      })}
    </div>
  );
};

export default SuiteNav;
