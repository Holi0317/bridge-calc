import type { PayloadAction } from "@reduxjs/toolkit";
import { prevGamesSlice } from "../prev-games-reducer";

export type IDeleteGameAction = PayloadAction<number, "PREV_GAMES/DELETE_GAME">;

/**
 * Delete a game from previous game state tree in redux.
 * @param index - index of the game in prevGame state desired to delete.
 */
export function deleteGameAction(index: number): IDeleteGameAction {
  return prevGamesSlice.actions.DELETE_GAME(index);
}
