import { changePlayersAction } from "./change-players";
import { ActionTypes } from "../../action-types";
import { genMap } from "../../../test-fixtures/current-game-states";
import { expect, test, vi } from "vitest";

test("it should return change players action", () => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
  const newNames = genMap("John", "Mary", "Henry", "Joe");
  const expected = {
    type: ActionTypes.CHANGE_PLAYERS,
    newNames,
    maker: "a",
    rounds: 13,
    time: 0,
  };
  const actual = changePlayersAction(newNames, "a", 13);
  expect(actual).toEqual(expected);
  vi.useRealTimers();
});
