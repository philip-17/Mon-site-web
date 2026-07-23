"use client";

import { useEffect, useState } from "react";
import { useLenis } from "@/components/providers/LenisProvider";
import { NAV_LINKS } from "@/lib/data";

export function Nav() {
  const lenis = useLenis();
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
    if (lenis) lenis.scrollTo(href, { offset: -40 });
    // Fallback (reduced-motion ou pré-hydratation) : saut instantané,
    // surtout pas de smooth imposé à qui a désactivé les animations
    else target?.scrollIntoView();
    // La navigation clavier suit le défilement : hash + focus sur la cible
    history.pushState(null, "", href);
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Navigation principale"
        className="relative isolate mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-[1400px] items-center justify-between rounded-full px-5 py-3 md:mt-5 md:px-7"
      >
        {/* Fond glass sur un calque dédié : on transitionne son opacity
            (composité) plutôt que le backdrop-filter lui-même (paint-bound).
            Wrapper séparé car .glass impose position: relative. */}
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
          className="font-display text-lg font-extrabold tracking-tight text-ink"
          aria-label="Revenir en haut"
        >
          P<span className="text-accent">.</span>
        </a>

        <ul className="flex items-center gap-4 md:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="group font-mono text-[11px] tracking-wide text-muted transition-colors duration-300 hover:text-ink md:text-xs"
              >
                <span className="text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {"//"}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
