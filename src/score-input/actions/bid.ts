import type { PayloadAction } from "@reduxjs/toolkit";
import { IPlayerMap } from "../../types";
import { currentGameSlice } from "../reducer/reducer";

export type IBidAction = PayloadAction<
  IPlayerMap<number> | undefined,
  "CURRENT_GAME/BID"
>;

/**
 * End bidding process in bridge game
 * @param payload - A map that maps player ID to their bid choice.
 * If undefined, bid property in currentGame state will be used
 */
export function bidAction(payload?: IPlayerMap<number>): IBidAction {
  return currentGameSlice.actions.BID(payload);
}
