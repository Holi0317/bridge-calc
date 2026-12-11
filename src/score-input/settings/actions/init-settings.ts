import type { PayloadAction } from "@reduxjs/toolkit";
import { GameState } from "../../reducer";
import { settingsSlice } from "../reducer";

export type IInitSettingsAction = PayloadAction<
  GameState,
  "GAME_SETTINGS/INIT_SETTINGS"
>;

/**
 * Initiate state of settings section by given game state.
 * If the state is null or stage is end, settings state will return to default.
 * @param state - Game state of on-going session
 */
export function initSettingsAction(state: GameState): IInitSettingsAction {
  return settingsSlice.actions.INIT_SETTINGS(state);
}
