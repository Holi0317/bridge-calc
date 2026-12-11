import { winAction } from "./win";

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
    type: "CURRENT_GAME/WIN",
    payload: { win: genMap(0, 0, 0, 0), time: 0 },
  };
  const actual = winAction(genMap(0, 0, 0, 0));
  expect(actual).toEqual(expected);
});

test("it should return win action with no win map", () => {
  const expected = {
    type: "CURRENT_GAME/WIN",
    payload: { time: 0 },
  };
  const actual = winAction();
  expect(actual).toEqual(expected);
});
