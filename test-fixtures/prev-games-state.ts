import type { IRootState } from "../src/types";

export function makePrevGamesTree(prevGames: readonly unknown[]): IRootState {
  return {
    prevGames: {
      prevGames,
    },
  } as unknown as IRootState;
}
