"use client";

import { useEffect, useRef, useState } from "react";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { SITE } from "@/lib/data";

/*
  À PERSONNALISER (TODO) : branche ton endpoint Formspree ici.
  1. Crée un formulaire sur https://formspree.io (gratuit)
  2. Remplace VOTRE_ID_ICI par l'identifiant fourni, ex. "https://formspree.io/f/mqkvabcd"
  Tant que le placeholder est en place, le formulaire affiche un message
  invitant à écrire directement par email.
*/
const FORMSPREE_ENDPOINT = "https://formspree.io/f/VOTRE_ID_ICI";

type Status = "idle" | "sending" | "success" | "error";

const PROJECT_TYPES = [
  "Site web",
  "Automatisation",
  "Design / contenu",
  "Autre",
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // À l'envoi réussi, le formulaire disparaît : on déplace le focus sur le
  // message de succès pour que la navigation clavier et les lecteurs
  // d'écran suivent.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    if (FORMSPREE_ENDPOINT.includes("VOTRE_ID_ICI")) {
      setStatus("error");
      setErrorMessage(
        `Le formulaire n'est pas encore branché — écris-moi directement à ${SITE.email}.`
      );
      return;
    }

    setStatus("sending");
    setErrorMessage(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        `L'envoi a échoué. Réessaie dans un instant, ou écris-moi à ${SITE.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="relative mx-auto w-full max-w-[1400px] px-5 py-28 md:px-10 md:py-44"
    >
      {/* Glow derrière le panneau du formulaire */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[480px] w-[480px] rounded-full bg-accent/10 blur-[130px]"
      />

      <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className="mb-4 font-mono text-xs tracking-widest text-muted md:text-sm">
              <span className="text-accent">{"//"}</span> contact
            </p>
          </Reveal>
          <h2
            id="contact-titre"
            className="font-display text-4xl font-extrabold tracking-tight text-ink md:text-6xl"
          >
            <SplitTitle text="Un projet en tête ?" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-muted">
              Site, automatisation, contenu — raconte-moi ce que tu veux
              construire, je réponds vite.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-8 inline-block font-mono text-sm text-ink underline decoration-accent decoration-2 underline-offset-8 transition-colors duration-300 hover:text-accent"
            >
              {SITE.email}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="md:col-span-7">
          <Glass className="rounded-3xl p-6 md:p-10">
            {status === "success" ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="flex min-h-[420px] flex-col items-start justify-center gap-4 outline-none"
              >
                <p className="font-mono text-xs tracking-widest text-accent">
                  {"// message envoyé"}
                </p>
                <p className="font-display text-2xl font-bold text-ink md:text-3xl">
                  Bien reçu.
                </p>
                <p className="max-w-[40ch] text-muted">
                  Merci pour ton message — je reviens vers toi très vite.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate={false}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="nom" className="font-mono text-xs text-muted">
                      Nom
                    </label>
                    <input
                      id="nom"
                      name="nom"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ton nom"
                      className="field"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="font-mono text-xs text-muted"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="ton@email.fr"
                      className="field"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <label
                    htmlFor="type-projet"
                    className="font-mono text-xs text-muted"
                  >
                    Type de projet
                  </label>
                  <select
                    id="type-projet"
                    name="type_de_projet"
                    className="field"
                    defaultValue={PROJECT_TYPES[0]}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="font-mono text-xs text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Parle-moi de ton projet…"
                    className="field resize-y"
                  />
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Magnetic>
                    <button
                      type="submit"
                      aria-disabled={status === "sending"}
                      aria-busy={status === "sending"}
                      className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-medium text-[var(--base)] shadow-[0_18px_50px_-18px_rgba(138,120,255,0.9)] transition-colors duration-300 hover:bg-accent-soft active:scale-[0.98] aria-busy:cursor-wait aria-busy:opacity-60"
                    >
                      {status === "sending" ? "Envoi en cours…" : "Envoyer"}
                    </button>
                  </Magnetic>
                  <p className="font-mono text-[10px] text-faint">
                    réponse sous 24 h, promis
                  </p>
                </div>

                {status === "error" && errorMessage && (
                  <p role="alert" className="mt-5 text-sm text-accent-soft">
                    {errorMessage}
                  </p>
                )}
              </form>
            )}
          </Glass>
        </Reveal>
      </div>
    </section>
  );
}
