import type { PayloadAction } from "@reduxjs/toolkit";
import { randomName } from "../../../example-names";
import { settingsSlice } from "../reducer";

export interface IAddNameActionPayload {
  /** Name of the new player. */
  name: string;
  /** A new ID for the player. */
  ID: string;
}

export type IAddNameAction = PayloadAction<
  IAddNameActionPayload,
  "GAME_SETTINGS/ADD_NAME"
>;

/**
 * Add a name to settings UI state and append to the end of the list.
 * This does NOT change currentGame state in the store.
 * @param name - Name of the new Player
 */
export function addNameAction(name: string): IAddNameAction {
  return settingsSlice.actions.ADD_NAME(name);
}

export function addRandomNameAction(): IAddNameAction {
  return addNameAction(randomName());
}
