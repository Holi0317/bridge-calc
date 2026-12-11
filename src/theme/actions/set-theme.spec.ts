import { expect, test } from "vitest";

import { setThemeAction } from "./set-theme";

test("it should return set theme action", () => {
  const expected = {
    type: "THEME/SET_THEME",
    payload: "default",
  };
  const actual = setThemeAction("default");
  expect(actual).toEqual(expected);
});
