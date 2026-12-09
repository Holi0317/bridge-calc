import { IRootState } from "../../types";
import { expect, test } from "vitest";
import { endTimeSelector, startTimeSelector } from "./time";
import {
  endedState,
  waitingBidState,
} from "../../../test-fixtures/current-game-states";

test("Start time selector should select null for null state", () => {
  const expected = null;
  const state = {
    currentGame: null,
  };
  const actual = startTimeSelector(state as unknown as IRootState);
  expect(actual).toBe(expected);
});

test("Start time selector should select start time", () => {
  const expected = new Date(0);
  const state = {
    currentGame: {
      ...waitingBidState,
    },
  };
  const actual = startTimeSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});

test("End time selector should select null for null state", () => {
  const expected = null;
  const state = {
    currentGame: null,
  };
  const actual = endTimeSelector(state as unknown as IRootState);
  expect(actual).toBe(expected);
});

test("End time selector should select null for running state", () => {
  const expected = null;
  const state = {
    currentGame: {
      ...waitingBidState,
    },
  };
  const actual = endTimeSelector(state as unknown as IRootState);
  expect(actual).toBe(expected);
});

test("End time selector should select time for ended state", () => {
  const expected = new Date(0);
  const state = {
    currentGame: {
      ...endedState,
    },
  };
  const actual = endTimeSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});
