import type { PayloadAction } from "@reduxjs/toolkit";
import { currentGameSlice } from "../reducer/reducer";

export type IUndoAction = PayloadAction<undefined, "CURRENT_GAME/UNDO">;

/**
 * Roll back from waitingWin stage to waitingBid stage.
 * If the stage is not waitingWin, no-op will be done.
 */
export function undoAction(): IUndoAction {
  return currentGameSlice.actions.UNDO();
}
