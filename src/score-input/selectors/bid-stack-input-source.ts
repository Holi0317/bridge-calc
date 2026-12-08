import { createSelector } from "reselect";
import { range } from "es-toolkit";
import {
  stackInputSourceCommonSelector,
  StackInputSourceCommon,
} from "./stack-input-source-common";
import { currentRoundSelector } from "./current-round";
import { bidSelector } from "./bid";
import { playerIDSelector } from "./player-id";
import { playerOrderSelector } from "./player-order";
import { createSource, fillObj } from "../../utils";
import { IPlayerMap } from "../../types";
import { IDropdownSource } from "../../material/dropdown";

/**
 * Select input source for MDC's dropdown on bid stack.
 */
export const bidStackInputSourceSelector = createSelector(
  stackInputSourceCommonSelector,
  playerIDSelector,
  currentRoundSelector,
  bidSelector,
  playerOrderSelector,
  (
    common: StackInputSourceCommon,
    playerID: string[],
    currentRound: number | null,
    bidMap: IPlayerMap<number>,
    playerOrder: string[],
  ): IPlayerMap<IDropdownSource<number>[]> => {
    if (common) {
      return common;
    }
    // currentRound is null exactly when the common short-circuit above returns
    // (no game or ended stage), so this is unreachable at runtime.
    if (currentRound === null) {
      return fillObj({}, playerID, []);
    }
    const defaultSrc = createSource(range(currentRound + 1));
    const bid = fillObj({}, playerID, defaultSrc);
    const bidSum: number = Object.values(bidMap).reduce(
      (acc, value) => acc + value,
      0,
    );

    // Surgery on bid options
    // Rules for bridge game. Last player cannot select the one that will cause sum == currentRound
    if (bidSum <= currentRound) {
      const lastPlayerID: string = playerOrder[playerOrder.length - 1];
      const delta = currentRound - bidSum;
      const option = { value: delta, label: `${delta}`, disabled: true };

      // All bid in the map points to the same object. A clone on the map is needed before mutating it.
      const clonedOptions = bid[lastPlayerID].slice();
      clonedOptions[delta] = option;
      bid[lastPlayerID] = clonedOptions;
    }
    return bid;
  },
);
