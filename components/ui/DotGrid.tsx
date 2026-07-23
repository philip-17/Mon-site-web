"use client";

import { useEffect, useRef } from "react";

/**
 * Effet signature du hero : grille de points réactive à la souris.
 * Canvas 2D, une seule boucle rAF, coupée quand le hero sort du viewport
 * ou que l'onglet est masqué. En mouvement réduit : frame statique
 * (redessinée à chaque resize, qui efface le bitmap du canvas).
 * Perf : styles de base quantifiés (pas d'allocation de chaîne par point),
 * demi-cadence sur écran tactile où la grille n'est qu'une vague lente.
 */
export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const GAP = 26;
    const INFLUENCE = 190;
    // Alpha de base ∈ [0.01, 0.10] : 25 niveaux précalculés suffisent
    const BASE_STYLES = Array.from(
      { length: 25 },
      (_, i) => `rgba(233, 234, 240, ${((i / 24) * 0.12).toFixed(4)})`
    );
    let width = 0;
    let height = 0;
    let dots: { x: number; y: number }[] = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let rafId = 0;
    let running = false;
    let visible = true;
    let frameCount = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (const dot of dots) {
        // Vague organique lente, indépendante de la souris
        const wave = Math.sin(t * 0.7 + (dot.x + dot.y) * 0.011);
        let alpha = 0.055 + 0.045 * wave;
        let radius = 1;
        let accent = 0;

        if (finePointer) {
          const dx = dot.x - mouseX;
          const dy = dot.y - mouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < INFLUENCE) {
            const force = 1 - dist / INFLUENCE;
            const eased = force * force;
            alpha = Math.min(0.9, alpha + eased * 0.85);
            radius = 1 + eased * 1.6;
            accent = eased;
          }
        }

        if (accent > 0.04) {
          // Lerp gris → ember (#FF4D00) — peu de points concernés
          const r = Math.round(233 + (255 - 233) * accent);
          const g = Math.round(234 + (77 - 234) * accent);
          const b = Math.round(240 + (0 - 240) * accent);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        } else {
          const idx = Math.min(24, Math.max(0, Math.round((alpha / 0.12) * 24)));
          ctx.fillStyle = BASE_STYLES[idx];
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / GAP) + 1;
      const rows = Math.ceil(height / GAP) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ x: c * GAP, y: r * GAP });
        }
      }

      // Réassigner canvas.width efface le bitmap : si la boucle ne tourne
      // pas (mouvement réduit, hero hors écran), restaurer une frame.
      if (reducedMotion || !running) draw(0);
    };

    const loop = (time: number) => {
      frameCount++;
      // Sans pointeur fin, la grille n'est qu'une vague lente : 30 fps suffisent
      if (finePointer || (frameCount & 1) === 0) draw(time);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      rafId = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    resize();

    if (reducedMotion) {
      draw(0);
    } else {
      start();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (finePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full"
    />
  );
}
