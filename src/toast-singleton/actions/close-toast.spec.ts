import { expect, test } from "vitest";

import { closeToastAction } from "./close-toast";

test("it should return close toast action", () => {
  const expected = {
    type: "TOAST/CLOSE",
  };
  const actual = closeToastAction();
  expect(actual).toEqual(expected);
});
