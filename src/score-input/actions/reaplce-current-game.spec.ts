import { expect, test } from "vitest";

import { replaceCurrentGameAction } from "./replace-current-game";

test("it should produce replace current game action", () => {
  const expected = {
    type: "CURRENT_GAME/REPLACE_CURRENT_GAME",
    payload: null,
  };
  const actual = replaceCurrentGameAction(null);
  expect(actual).toEqual(expected);
});
