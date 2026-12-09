import { expect, test } from "vitest";
import { dupe } from "./dupe";

test("dupe should return empty array for empty array input", () => {
  const input: number[] = [];
  const expected: number[] = [];
  const actual = dupe(input);
  expect(actual).toEqual(expected);
});

test("dupe should return empty array for all unique items", () => {
  const input = [1, 2, 3, 4, 5];
  const expected: number[] = [];
  const actual = dupe(input);
  expect(actual).toEqual(expected);
});

test("dupe should not mutate the input array", () => {
  const input = [1, 2, 3];
  const expected = [1, 2, 3];
  dupe(input);
  expect(input).toEqual(expected);
});

test("dupe should return only 1 duplicated item for duplicated element", () => {
  const input = [1, 2, 3, 2, 1, 2];

  // 2 is repeated first
  const expected = [2, 1];
  const actual = dupe(input);
  expect(actual).toEqual(expected);
});
