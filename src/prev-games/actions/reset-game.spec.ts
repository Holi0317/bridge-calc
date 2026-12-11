import { expect, test } from "vitest";
import { resetGamesAtion } from "./reset-games";

test("it should return reset games action", () => {
  const expected = {
    type: "PREV_GAMES/RESET_GAMES",
  };
  const actual = resetGamesAtion();
  expect(actual).toEqual(expected);
});
