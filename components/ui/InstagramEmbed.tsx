"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/data";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/** Le script officiel embed.js n'est chargé qu'une seule fois pour la page.
    En cas d'échec, le cache est invalidé pour permettre une nouvelle
    tentative (autre embed, remontage…). */
let embedScriptPromise: Promise<void> | null = null;
function loadEmbedScript(): Promise<void> {
  if (embedScriptPromise) return embedScriptPromise;
  embedScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      embedScriptPromise = null;
      script.remove();
      reject(new Error("embed.js failed"));
    };
    document.body.appendChild(script);
  });
  return embedScriptPromise;
}

type InstagramEmbedProps = {
  url: string;
};

/**
 * Post Instagram via l'embed officiel (blockquote + embed.js côté client).
 * - Chargement différé : le script tiers et l'iframe ne partent que quand
 *   la section approche du viewport (rootMargin 400px).
 * - Si l'embed ne charge pas (script bloqué, réseau…), bascule sur une
 *   carte stylisée cliquable vers le post.
 */
export function InstagramEmbed({ url }: InstagramEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearViewport) return;
    let cancelled = false;
    let timer: number | undefined;

    loadEmbedScript()
      .then(() => {
        if (cancelled) return;
        window.instgrm?.Embeds.process();
        // Le script est là : on ne chronomètre plus que l'injection de
        // l'iframe (le téléchargement du script, lui, n'a pas de limite)
        timer = window.setTimeout(() => {
          if (!cancelled && !containerRef.current?.querySelector("iframe")) {
            setFailed(true);
          }
        }, 4000);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [nearViewport, url]);

  if (failed) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="glass group flex aspect-[4/5] flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98]"
      >
        <div className="flex items-center justify-between">
          <InstagramGlyph className="size-6 text-muted transition-colors duration-300 group-hover:text-accent" />
          <span className="font-mono text-[10px] tracking-widest text-faint">
            {"// post instagram"}
          </span>
        </div>
        <div>
          <p className="font-display text-xl font-bold text-ink">
            {SITE.handle}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted transition-colors duration-300 group-hover:text-ink">
            Voir sur Instagram
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </p>
        </div>
      </a>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-[420px] overflow-hidden rounded-3xl [&_iframe]:!m-0 [&_iframe]:!max-w-full [&_iframe]:!min-w-0 [&_iframe]:!rounded-3xl [&_iframe]:!border-0"
    >
      {nearViewport && (
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{
            background: "transparent",
            border: 0,
            margin: 0,
            padding: 0,
            width: "100%",
          }}
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            Voir ce post Instagram
          </a>
        </blockquote>
      )}
    </div>
  );
}

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
