import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { site } from "@/lib/data";

const NAV_LINKS = [
  { href: "#a-propos", label: "À propos" },
  { href: "#projets", label: "Projets" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <a href="#hero" className="font-mono text-sm font-semibold">
            {"<"}MY{" />"}
          </a>
          <p className="mt-3 text-sm text-muted">
            {site.role} basé à {site.location}. Disponible pour de nouvelles opportunités.
          </p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <ul className="flex flex-col gap-2 text-sm text-muted md:flex-row md:gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-foreground transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profil GitHub"
            className="text-muted hover:text-foreground transition-colors"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profil LinkedIn"
            className="text-muted hover:text-foreground transition-colors"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Envoyer un email"
            className="text-muted hover:text-foreground transition-colors"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="border-t border-border px-6 py-6">
        <p className="mx-auto max-w-6xl text-center text-xs text-muted font-mono">
          © {new Date().getFullYear()} {site.name} — Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
