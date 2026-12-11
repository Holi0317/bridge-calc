import type { PayloadAction } from "@reduxjs/toolkit";
import { themeSlice } from "../theme-reducer";

export type ISetThemeAction = PayloadAction<string, "THEME/SET_THEME">;

/**
 * Set theme of the app.
 * See theme-sources.ts for available themes.
 */
export function setThemeAction(theme: string): ISetThemeAction {
  return themeSlice.actions.SET_THEME(theme);
}
