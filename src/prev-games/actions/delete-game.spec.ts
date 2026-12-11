import { expect, test } from "vitest";
import { deleteGameAction } from "./delete-game";

test("it should return delete game action", () => {
  const expected = {
    type: "PREV_GAMES/DELETE_GAME",
    payload: 3,
  };
  const actual = deleteGameAction(3);
  expect(actual).toEqual(expected);
});
