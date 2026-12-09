import { skipAction } from "./skip";
import { ActionTypes } from "../../action-types";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
});
afterEach(() => {
  vi.useRealTimers();
});

test("it should return a skip action", () => {
  const expected = {
    type: ActionTypes.SKIP,
    time: 0,
    times: 1,
  };
  const actual = skipAction(1);
  expect(actual).toEqual(expected);
});

test("it should return skip action with n rounds specified", () => {
  const expected = {
    type: ActionTypes.SKIP,
    time: 0,
    times: 5,
  };
  const actual = skipAction(5);
  expect(actual).toEqual(expected);
});
