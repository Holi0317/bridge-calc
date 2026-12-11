import type { PayloadAction } from "@reduxjs/toolkit";
import { toastSingletonSlice } from "../toast-singleton-reducer";

export interface IShowToastActionPayload {
  message: string;
  autoHideDuration: number;
}

export type IShowToastAction = PayloadAction<
  IShowToastActionPayload,
  "TOAST/SHOW"
>;

export function showToastAction(
  message: string,
  autoHideDuration = 3000,
): IShowToastAction {
  return toastSingletonSlice.actions.SHOW(message, autoHideDuration);
}
