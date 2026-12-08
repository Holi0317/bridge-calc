import { lazy } from "react";

export const PrevGamesView = lazy(() =>
  import("../prev-games").then((mod) => ({ default: mod.PrevGames })),
);
