import { deepFreeze } from "./deep-freeze";
import { ISettingsState } from "../src/score-input/settings/reducer";

export const defaultState = deepFreeze({
  maker: null,
  makerDirty: false,
  names: {},
  expandedPanel: null,
});

/**
 * Make part of redux state tree for testing game settings.
 *
 * @param {object} rest The object to be spread in gameSettings key
 * @returns {object} Partial tree for consumption
 */
export function makeSettingsTree(rest: Partial<ISettingsState> = {}): {
  gameSettings: ISettingsState;
} {
  return {
    gameSettings: {
      ...defaultState,
      ...rest,
    },
  };
}
