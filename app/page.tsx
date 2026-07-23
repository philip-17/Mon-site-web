import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Socials } from "@/components/sections/Socials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SITE } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav />
      {/* tabIndex -1 : le skip-link peut poser le focus sur le contenu ;
          outline-none neutralise le contour focus global sur ce seul bloc */}
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        {/* Transition douce hero → présentation : mots-clés qui défilent */}
        <Marquee items={SITE.skills} />
        <About />
        <Projects />
        <Socials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
