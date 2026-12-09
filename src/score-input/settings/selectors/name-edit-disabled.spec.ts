import { expect, test } from "vitest";
import { nameEditDisabledSelector } from "./name-edit-disabled";
import { makeSettingsTree } from "../../../../test-fixtures/settings-state";
import { IRootState } from "../../../../src/types";

test("it should select makerDirty state", () => {
  const expected = true;
  const state = makeSettingsTree({
    makerDirty: true,
  });
  const actual = nameEditDisabledSelector(state as IRootState);
  expect(actual).toEqual(expected);
});
