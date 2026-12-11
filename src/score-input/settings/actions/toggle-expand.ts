import type { PayloadAction } from "@reduxjs/toolkit";
import { PANEL } from "../panel";
import { settingsSlice } from "../reducer";

export type IToggleExpandAction = PayloadAction<
  PANEL,
  "GAME_SETTINGS/TOGGLE_SETTING_PANEL"
>;

/**
 * Toggle expansion state a setting panel
 *
 * @param panel - The panel to be toggled
 */
export function toggleExpandAction(panel: PANEL): IToggleExpandAction {
  return settingsSlice.actions.TOGGLE_SETTING_PANEL(panel);
}
