import { expect, test } from "vitest";
import { makeSettingsTree } from "../../../../test-fixtures/settings-state";
import { PANEL } from "../panel";
import { expandedPanelSelector } from "./expanded-panel";
import { IRootState } from "../../../../src/types";

test("it should select currently expanded panel", () => {
  const state = makeSettingsTree({
    expandedPanel: PANEL.ROUND_MANAGEMENT,
  });
  const expected = PANEL.ROUND_MANAGEMENT;
  const actual = expandedPanelSelector(state as IRootState);
  expect(actual).toEqual(expected);
});
