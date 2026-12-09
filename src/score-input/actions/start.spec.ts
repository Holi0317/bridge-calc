import { startAction } from "./start";
import { expect, test, vi } from "vitest";

test("it should returns start action", () => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
  const actual = startAction(13, ["John", "Mary", "Henry", "Joe"], 1);
  expect(actual).toMatchSnapshot();
  vi.useRealTimers();
});
