import { expect, test } from "vitest";
import { addGameAction } from "./add-game";
import { ActionTypes } from "../../action-types";
import type { PrevGameEntry } from "../types";

test("it should return add game action", () => {
  const expected = {
    type: ActionTypes.ADD_GAME,
    payload: {
      // Fake IPrevGameEntry type object
      type: "IPrevGameEntry",
    },
  };
  const actual = addGameAction({
    type: "IPrevGameEntry",
  } as unknown as PrevGameEntry);
  expect(actual).toEqual(expected);
});
