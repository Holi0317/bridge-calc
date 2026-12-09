import { expect, test } from "vitest";
import { selectedThemeSelector } from "./selected-theme";
import type { IRootState } from "../../types";

test("it should select correct attribute", () => {
  const state = {
    theme: {
      theme: "default",
    },
  };
  const expected = "default";
  const actual = selectedThemeSelector(state as IRootState);
  expect(actual).toEqual(expected);
});
