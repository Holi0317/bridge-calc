import type { PayloadAction } from "@reduxjs/toolkit";
import { IPlayerMap } from "../../types";
import { currentGameSlice } from "../reducer/reducer";

export interface IWinActionPayload {
  win: IPlayerMap<number> | undefined;
  time: number;
}

export type IWinAction = PayloadAction<IWinActionPayload, "CURRENT_GAME/WIN">;

/**
 * End winning process in bridge game.
 * I.e. End one round
 *
 * @param win - A map that maps player ID to their win choice.
 * If this is not defined, win property in currentGame state will be used as fallback.
 */
export function winAction(win?: IPlayerMap<number>): IWinAction {
  return currentGameSlice.actions.WIN(win);
}
