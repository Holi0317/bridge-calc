import type { PayloadAction } from "@reduxjs/toolkit";
import { entrySlice } from "../entry-reducer";

export type IResetAction = PayloadAction<undefined, "ENTRY/RESET">;

/**
 * Reset state to default one.
 */
export function resetAction(): IResetAction {
  return entrySlice.actions.RESET();
}
