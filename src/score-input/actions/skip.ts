import type { PayloadAction } from "@reduxjs/toolkit";
import { currentGameSlice } from "../reducer/reducer";

export interface ISkipActionPayload {
  times: number;
  time: number;
}

export type ISkipAction = PayloadAction<
  ISkipActionPayload,
  "CURRENT_GAME/SKIP"
>;

/**
 * Skip n round(s).
 * @param times - Number of rounds to be skip.
 */
export function skipAction(times: number): ISkipAction {
  return currentGameSlice.actions.SKIP(times);
}
