import { expect, test } from "vitest";

import { setMakerAction } from "./set-maker";

test("it should return set maker action", () => {
  const expected = {
    type: "GAME_SETTINGS/SET_MAKER",
    payload: "001",
  };
  const actual = setMakerAction("001");
  expect(actual).toEqual(expected);
});
