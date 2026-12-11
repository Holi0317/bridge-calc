import type { PayloadAction } from "@reduxjs/toolkit";
import { settingsSlice } from "../reducer";

export type ISetMakerAction = PayloadAction<string, "GAME_SETTINGS/SET_MAKER">;

/**
 * Set maker in UI settings UI.
 * This does NOT change anything in currentGame state of our store.
 * @param maker - Player ID of the maker to be set.
 */
export function setMakerAction(maker: string): ISetMakerAction {
  return settingsSlice.actions.SET_MAKER(maker);
}
