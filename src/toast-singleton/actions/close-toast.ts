import type { PayloadAction } from "@reduxjs/toolkit";
import { toastSingletonSlice } from "../toast-singleton-reducer";

export type ICloseToastAction = PayloadAction<undefined, "TOAST/CLOSE">;

export function closeToastAction(): ICloseToastAction {
  return toastSingletonSlice.actions.CLOSE();
}
