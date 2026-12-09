import { expect, test } from "vitest";
import { isMakerCleanSelector } from "./is-maker-clean";
import { IRootState } from "../../../types";

/**
 * Make part of redux tree for testing
 * @param {Boolean} makerDirty - `state.gameSettings.makerDirty`
 * @returns {Object} Part of redux tree for consumption
 */
function makeTree(makerDirty: boolean): unknown {
  return {
    gameSettings: { makerDirty },
  };
}

test("it should return true for clean state", () => {
  const tree = makeTree(false);
  const expected = true;
  const actual = isMakerCleanSelector(tree as unknown as IRootState);
  expect(actual).toEqual(expected);
});

test("it should return false for dirty state", () => {
  const tree = makeTree(true);
  const expected = false;
  const actual = isMakerCleanSelector(tree as unknown as IRootState);
  expect(actual).toEqual(expected);
});
