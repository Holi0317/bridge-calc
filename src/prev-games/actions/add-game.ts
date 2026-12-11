import type { PayloadAction } from "@reduxjs/toolkit";
import { PrevGameEntry } from "../types";
import { prevGamesSlice } from "../prev-games-reducer";

export type IAddGameAction = PayloadAction<
  PrevGameEntry,
  "PREV_GAMES/ADD_GAME"
>;

/**
 * Push a prevGame entry to the tail of prevGame array in state.
 * @param payload - The prevGame entry
 */
export function addGameAction(payload: PrevGameEntry): IAddGameAction {
  return prevGamesSlice.actions.ADD_GAME(payload);
}
