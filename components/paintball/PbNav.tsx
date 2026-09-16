"use client";

import { useEffect, useState } from "react";
import { useLenis } from "@/components/providers/LenisProvider";
import { usePanier } from "@/components/paintball/CartProvider";
import { PB_NAV, PB_SITE } from "@/lib/paintball-data";

/** Navigation fixe : ancres douces, compteur de panier, retour portfolio. */
export function PbNav() {
  const lenis = useLenis();
  const { nbArticles, ouvrir } = usePanier();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector<HTMLElement>(href);
    if (lenis) lenis.scrollTo(href, { offset: -80 });
    else target?.scrollIntoView();
    history.pushState(null, "", href);
    // La navigation clavier suit le défilement
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Navigation principale"
        className="relative isolate mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-[1400px] items-center justify-between rounded-full px-4 py-2.5 md:mt-5 md:px-6"
      >
        {/* Fond glass sur calque dédié : on transitionne son opacity
            (composité) plutôt que le backdrop-filter (paint-bound). */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 rounded-full transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="glass size-full rounded-full" />
        </div>

        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            if (lenis) lenis.scrollTo(0);
            else window.scrollTo(0, 0);
          }}
          className="flex items-center gap-2.5"
          aria-label="SPLATT — revenir en haut"
        >
          <span className="relative grid size-8 place-items-center">
            <span className="absolute inset-0 rounded-full bg-accent" />
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-toxic" />
            <span className="relative font-display text-sm font-extrabold text-[#0a0b10]">
              S
            </span>
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-ink md:text-lg">
            {PB_SITE.name}
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {PB_NAV.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="group font-mono text-xs tracking-wide text-muted transition-colors duration-300 hover:text-ink"
              >
                <span className="text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {"//"}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={ouvrir}
            className="relative flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[11px] tracking-wide text-muted transition-colors duration-300 hover:border-accent/50 hover:text-ink"
            aria-label={`Ouvrir le panier (${nbArticles} article${nbArticles > 1 ? "s" : ""})`}
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M2.5 3h2l1.7 8.5h8.4l1.4-6H6M7.5 16.5a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="hidden sm:inline">Panier</span>
            {nbArticles > 0 && (
              <span className="grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-[#0a0b10]">
                {nbArticles}
              </span>
            )}
          </button>

          <a
            href="#terrains"
            onClick={(e) => go(e, "#terrains")}
            className="hidden rounded-full bg-accent px-4 py-2 font-mono text-[11px] font-semibold tracking-wide text-[#0a0b10] transition-transform duration-300 hover:scale-[1.04] sm:block"
          >
            Réserver
          </a>
        </div>
      </nav>
    </header>
  );
}
