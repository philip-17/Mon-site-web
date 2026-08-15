import Link from "next/link";
import { SITE } from "@/lib/data";
import { CopyrightYear } from "@/components/ui/CopyrightYear";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center md:px-10">
        <p className="font-mono text-xs text-faint">
          © <CopyrightYear /> {SITE.name} · {SITE.handle}
        </p>
        <div className="flex items-center gap-8">
          <Link
            href="/boussole"
            className="font-mono text-xs text-muted transition-colors duration-300 hover:text-accent"
          >
            la boussole
          </Link>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted transition-colors duration-300 hover:text-accent"
          >
            instagram
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="font-mono text-xs text-muted transition-colors duration-300 hover:text-accent"
          >
            email
          </a>
        </div>
      </div>
    </footer>
  );
}
