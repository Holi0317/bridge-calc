import { expect, test } from "vitest";
import { resetAction } from "./reset";

test("it should return reset action", () => {
  const expected = {
    type: "ENTRY/RESET",
  };
  const actual = resetAction();
  expect(actual).toEqual(expected);
});
