import type { PayloadAction } from "@reduxjs/toolkit";
import { prevGamesSlice } from "../prev-games-reducer";

export type IResetGamesAction = PayloadAction<
  undefined,
  "PREV_GAMES/RESET_GAMES"
>;

/**
 * Clear previous games array from redux state tree.
 */
export function resetGamesAtion(): IResetGamesAction {
  return prevGamesSlice.actions.RESET_GAMES();
}
