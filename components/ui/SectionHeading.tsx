import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  /** Label mono façon commentaire de code, sans les "//" */
  kicker: string;
  title: string;
  id?: string;
};

/** En-tête de section : label mono `// kicker` + grand titre display. */
export function SectionHeading({ kicker, title, id }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="mb-4 font-mono text-xs tracking-widest text-muted md:text-sm">
        <span className="text-accent">{"//"}</span> {kicker}
      </p>
      <h2
        id={id}
        className="font-display text-4xl font-extrabold tracking-tight text-ink md:text-6xl"
      >
        {title}
      </h2>
    </Reveal>
  );
}
