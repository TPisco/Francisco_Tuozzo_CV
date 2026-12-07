"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { GameId } from "@/data/games";
import { useI18n } from "@/i18n/provider";

/**
 * What the page shows until the game's code arrives, and so all the server
 * sends: the game's name, tagline and description are here too, visually
 * hidden, for search engines and screen readers. Once the game loads, its
 * title screen takes over with its own heading.
 */
function Loading({ id }: { id: GameId }) {
  const { t } = useI18n();
  const copy = t.games[id];
  return (
    <main className="fixed inset-0 flex items-center justify-center bg-ink text-sm font-medium text-cream/70">
      <div className="sr-only">
        <h1>{copy.title}</h1>
        <p>{copy.tagline}</p>
        <p>{copy.description}</p>
      </div>
      {t.gameShell.loading}
    </main>
  );
}

/**
 * Each game's code, loaded only on its own page and only in the browser (it
 * draws to a canvas). A new game adds one line here.
 */
const gameComponents: Record<GameId, ComponentType> = {
  runFrancisco: dynamic(() => import("@/games/run-francisco/game"), {
    ssr: false,
    loading: () => <Loading id="runFrancisco" />,
  }),
};

export function GameLoader({ id }: { id: GameId }) {
  const Game = gameComponents[id];
  return <Game />;
}
