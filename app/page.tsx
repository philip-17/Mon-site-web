import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Socials } from "@/components/sections/Socials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      {/* tabIndex -1 : le skip-link peut poser le focus sur le contenu ;
          outline-none neutralise le contour focus global sur ce seul bloc */}
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Socials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
