import type { PayloadAction } from "@reduxjs/toolkit";
import { themeSlice } from "../theme-reducer";

export type IToggleDarkAction = PayloadAction<undefined, "THEME/TOGGLE_DARK">;

/**
 * Toggle if dark theme should be used or not.
 */
export function toggleDarkAction(): IToggleDarkAction {
  return themeSlice.actions.TOGGLE_DARK();
}
