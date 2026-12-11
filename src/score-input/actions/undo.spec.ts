import { expect, test } from "vitest";
import { undoAction } from "./undo";

test("it should return undo action", () => {
  const expected = {
    type: "CURRENT_GAME/UNDO",
  };
  const actual = undoAction();
  expect(actual).toEqual(expected);
});
