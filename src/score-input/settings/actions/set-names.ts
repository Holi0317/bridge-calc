import type { PayloadAction } from "@reduxjs/toolkit";
import { IPlayerMap } from "../../../types";
import { PlayerName } from "../selectors/name-input-list-source";
import { settingsSlice } from "../reducer";

export type ISetNamesAction = PayloadAction<
  IPlayerMap<string>,
  "GAME_SETTINGS/SET_NAMES"
>;

/**
 * Set names state in settings UI.
 * This does NOT change anything in currentGame state in the store
 * @param newNames - New name map to be set.
 */
export function setNamesAction(newNames: IPlayerMap<string>): ISetNamesAction {
  return settingsSlice.actions.SET_NAMES(newNames);
}

export function setNamesFromArrayAction(
  newNames: PlayerName[],
): ISetNamesAction {
  return setNamesAction(Object.fromEntries(newNames));
}
