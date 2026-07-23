import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramEmbed } from "@/components/ui/InstagramEmbed";
import { INSTAGRAM_POSTS, SITE } from "@/lib/data";

export function Socials() {
  return (
    <section
      id="reseaux"
      aria-labelledby="reseaux-titre"
      className="mx-auto w-full max-w-[1400px] px-5 py-28 md:px-10 md:py-44"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          kicker="réseaux"
          title="Côté contenu"
          id="reseaux-titre"
        />
        <Reveal delay={0.15}>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors duration-300 hover:text-accent"
          >
            {SITE.handle}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </Reveal>
      </div>

      {/* Décalages verticaux volontaires : rythme de colonne, pas une rangée figée */}
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-20 md:grid-cols-3 md:gap-8">
        {INSTAGRAM_POSTS.map((url, i) => (
          <Reveal
            key={url}
            delay={0.1 + i * 0.12}
            className={i === 1 ? "md:mt-14" : i === 2 ? "md:mt-7" : undefined}
          >
            <InstagramEmbed url={url} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
