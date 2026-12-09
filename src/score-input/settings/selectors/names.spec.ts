import { expect, test } from "vitest";
import { namesSelector } from "../../../../src/score-input/settings/selectors/names";
import { makeSettingsTree } from "../../../../test-fixtures/settings-state";
import { IRootState } from "../../../../src/types";

test("names property should be selected from ui/settings", () => {
  const state = makeSettingsTree();
  const expected = {};
  const actual = namesSelector(state as IRootState);
  expect(actual).toEqual(expected);
});
