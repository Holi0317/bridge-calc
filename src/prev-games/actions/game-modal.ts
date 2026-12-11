import type { PayloadAction } from "@reduxjs/toolkit";
import { prevGamesSlice } from "../prev-games-reducer";

export type ISetGameModalAction = PayloadAction<
  number | null,
  "PREV_GAMES/SET_GAME_MODAL"
>;

/**
 * Set a game modal to display
 * @param index Index of the game entry in the prevGames array
 */
export function showGameModalAction(index: number): ISetGameModalAction {
  return prevGamesSlice.actions.SET_GAME_MODAL(index);
}

/**
 * Close game modals
 */
export function closeGameModalAction(): ISetGameModalAction {
  return prevGamesSlice.actions.SET_GAME_MODAL(null);
}
