import { winAction } from "./win";
import { ActionTypes } from "../../action-types";
import { genMap } from "../../../test-fixtures/current-game-states";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
});
afterEach(() => {
  vi.useRealTimers();
});

test("it should return win action", () => {
  const expected = {
    type: ActionTypes.WIN,
    win: genMap(0, 0, 0, 0),
    time: 0,
  };
  const actual = winAction(genMap(0, 0, 0, 0));
  expect(actual).toEqual(expected);
});

test("it should return win action with no payload", () => {
  const expected = {
    type: ActionTypes.WIN,
    time: 0,
  };
  const actual = winAction();
  expect(actual).toEqual(expected);
});
