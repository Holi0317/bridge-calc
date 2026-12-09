import { IRootState } from "../../types";
import { expect, test } from "vitest";
import { namesSelector } from "./names";
import {
  genMap,
  waitingBidState,
} from "../../../test-fixtures/current-game-states";

test("empty object should be selected if currentGame is null", () => {
  const expected = {};
  const state = {
    currentGame: null,
  };
  const actual = namesSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});

test("Names should be selected", () => {
  const expected = genMap("John", "Mary", "Henry", "Joe");
  const state = {
    currentGame: {
      ...waitingBidState,
    },
  };
  const actual = namesSelector(state as unknown as IRootState);
  expect(actual).toEqual(expected);
});
