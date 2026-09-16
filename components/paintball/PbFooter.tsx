import Link from "next/link";
import { CopyrightYear } from "@/components/ui/CopyrightYear";
import { PB_NAV, PB_SITE } from "@/lib/paintball-data";

export function PbFooter() {
  return (
    <footer className="border-t border-line bg-raised">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-14 md:px-10 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
              {PB_SITE.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {PB_SITE.baseline} — {PB_SITE.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <nav aria-label="Pied de page">
              <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
                Le site
              </p>
              <ul className="mt-4 space-y-2.5">
                {PB_NAV.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors duration-300 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
                Contact
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <a
                    href={`mailto:${PB_SITE.email}`}
                    className="transition-colors duration-300 hover:text-ink"
                  >
                    {PB_SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+33${PB_SITE.phone.replace(/\D/g, "").slice(1)}`}
                    className="transition-colors duration-300 hover:text-ink"
                  >
                    {PB_SITE.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
                Ailleurs
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <Link
                    href="/"
                    className="transition-colors duration-300 hover:text-ink"
                  >
                    ← Retour au portfolio
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[10px] tracking-wider text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {PB_SITE.name.toUpperCase()} — SITE DE
            DÉMONSTRATION
          </p>
          <p>VISUELS GÉNÉRÉS PAR IA · AUCUNE VENTE RÉELLE</p>
        </div>
      </div>
    </footer>
  );
}
