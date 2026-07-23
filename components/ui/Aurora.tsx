/**
 * Fond "aurora" du hero : trois nappes de couleur floutées (iris, rose,
 * violet) qui dérivent lentement en boucle. Pur CSS (voir globals.css) —
 * aucune boucle JS, et le mouvement est neutralisé par prefers-reduced-motion.
 */
export function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="aurora-blob aurora-a" />
      <div className="aurora-blob aurora-b" />
      <div className="aurora-blob aurora-c" />
    </div>
  );
}
