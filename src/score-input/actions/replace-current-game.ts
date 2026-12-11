import type { PayloadAction } from "@reduxjs/toolkit";
import { GameState } from "../reducer";
import { currentGameSlice } from "../reducer/reducer";

export type IReplaceCurrentGameAction = PayloadAction<
  GameState,
  "CURRENT_GAME/REPLACE_CURRENT_GAME"
>;

export function replaceCurrentGameAction(
  payload: GameState,
): IReplaceCurrentGameAction {
  return currentGameSlice.actions.REPLACE_CURRENT_GAME(payload);
}
