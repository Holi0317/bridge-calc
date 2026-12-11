import type { PayloadAction } from "@reduxjs/toolkit";
import { randomName } from "../../example-names";
import { entrySlice } from "../entry-reducer";

export type IAddPlayerAction = PayloadAction<string, "ENTRY/ADD_PLAYER">;

/**
 * Add a new player for entry options.
 * @parm payload - The name of new player
 */
export function addPlayerAction(payload: string): IAddPlayerAction {
  return entrySlice.actions.ADD_PLAYER(payload);
}

/**
 * Add a new player with random name to entry options.
 */
export function addRandomPlayerAction(): IAddPlayerAction {
  return addPlayerAction(randomName());
}
