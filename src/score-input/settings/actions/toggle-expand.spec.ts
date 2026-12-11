import { expect, test } from "vitest";

import { PANEL } from "../panel";
import { toggleExpandAction } from "./toggle-expand";

test("it should return correct action", () => {
  const expected = {
    type: "GAME_SETTINGS/TOGGLE_SETTING_PANEL",
    payload: PANEL.CHANGE_MAKER,
  };
  const actual = toggleExpandAction(PANEL.CHANGE_MAKER);
  expect(actual).toEqual(expected);
});
