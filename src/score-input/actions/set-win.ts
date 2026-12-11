import type { PayloadAction } from "@reduxjs/toolkit";
import { IPlayerMap } from "../../types";
import { currentGameSlice } from "../reducer/reducer";

export type ISetWinAction = PayloadAction<
  IPlayerMap<number>,
  "CURRENT_GAME/SET_WIN"
>;

/**
 * Set the win property in current game cache.
 * Not to be confused with WIN action.
 *
 * @param payload - A map that maps player ID to their win choice
 */
export function setWinAction(payload: IPlayerMap<number>): ISetWinAction {
  return currentGameSlice.actions.SET_WIN(payload);
}
