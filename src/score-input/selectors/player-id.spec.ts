import { IRootState } from "../../types";
import { expect, test } from "vitest";
import { playerIDSelector } from "./player-id";
import { waitingBidState } from "../../../test-fixtures/current-game-states";

test("Empty array should be selected when state is null", () => {
  const state = {
    currentGame: null,
  };
  const expected: string[] = [];
  const actual = playerIDSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});

test("Player IDs should be selected", () => {
  const state = {
    currentGame: {
      ...waitingBidState,
    },
  };
  const expected = ["a", "b", "c", "d"];
  const actual = playerIDSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});
