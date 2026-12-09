import { deepFreeze } from "./deep-freeze";
import type { IRootState } from "../src/types";
import type { IEntryState } from "../src/entry/entry-reducer";

export const defaultState: IEntryState = deepFreeze({
  rounds: 13,
  startingRound: 1,
  playerNames: ["John", "Mary", "Henry", "Joe"],
  importOpened: false,
});

/**
 * Create mock redux state tree for test related to entry module.
 *
 * @param {object} rest Object to override default state in return tree
 * @returns {object} partial redux tree for testing
 */
export function makeEntryTree(rest: Partial<IEntryState>): IRootState {
  return {
    entry: {
      ...defaultState,
      ...rest,
    },
  } as IRootState;
}
