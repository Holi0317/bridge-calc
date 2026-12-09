import { IRootState } from "../../types";
import { expect, test } from "vitest";
import { playerOrderSelector } from "./player-order";
import {
  endedState,
  waitingBidState,
} from "../../../test-fixtures/current-game-states";

test("empty array should be selected for null state", () => {
  const expected: string[] = [];
  const state = {
    currentGame: null,
  };
  const actual = playerOrderSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});

test("empty array should be selected for ended state", () => {
  const expected: string[] = [];
  const state = {
    currentGame: {
      ...endedState,
    },
  };
  const actual = playerOrderSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});

test("player order should be selected", () => {
  const expected = ["a", "b", "c", "d"];
  const state = {
    currentGame: {
      ...waitingBidState,
    },
  };
  const actual = playerOrderSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});
