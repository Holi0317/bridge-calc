import { start } from "./start";

import { startAction as startAction } from "../actions/start";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const playerNames = ["John", "Mary", "Henry", "Joe"];

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
});
afterEach(() => {
  vi.useRealTimers();
});

test("it should generate state according to action", () => {
  const action = startAction(13, playerNames, 1);
  const actual = start(action.payload);
  expect(actual).toMatchSnapshot();
});

test("Starting in the middle of the game should work", () => {
  const action = startAction(13, playerNames, 5);
  const actual = start(action.payload);
  expect(actual).toMatchSnapshot();
});
