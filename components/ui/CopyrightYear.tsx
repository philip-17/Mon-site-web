"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Année du copyright : le HTML statique porte l'année du build, le client
 * la remplace par l'année réelle de la visite juste après l'hydratation
 * (useSyncExternalStore évite tout mismatch d'hydratation).
 */
export function CopyrightYear() {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => new Date().getFullYear()
  );
}
