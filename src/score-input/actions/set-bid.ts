import type { PayloadAction } from "@reduxjs/toolkit";
import { IPlayerMap } from "../../types";
import { currentGameSlice } from "../reducer/reducer";

export type ISetBidAction = PayloadAction<
  IPlayerMap<number>,
  "CURRENT_GAME/SET_BID"
>;

/**
 * Set the bid property in current game cache.
 * Not to be confused with BID action.
 *
 * @param payload - A map that maps player ID to their bid choice
 */
export function setBidAction(payload: IPlayerMap<number>): ISetBidAction {
  return currentGameSlice.actions.SET_BID(payload);
}
