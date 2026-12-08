import { createSelector } from "reselect";
import { range } from "es-toolkit";
import {
  StackInputSourceCommon,
  stackInputSourceCommonSelector,
} from "./stack-input-source-common";
import { currentRoundSelector } from "./current-round";
import { playerIDSelector } from "./player-id";
import { stageSelector } from "./stage";
import { winSelector } from "./win";
import { createSource, fillObj } from "../../utils";
import { GameStage } from "../game-stage";
import { IPlayerMap } from "../../types";
import { IDropdownSource } from "../../material/dropdown";

/**
 * Select input source for MDC's dropdown on win stack.
 */
export const winStackInputSourceSelector = createSelector(
  stackInputSourceCommonSelector,
  stageSelector,
  playerIDSelector,
  currentRoundSelector,
  winSelector,
  (
    common: StackInputSourceCommon,
    stage: GameStage | null,
    playerID: string[],
    currentRound: number | null,
    winMap: IPlayerMap<number>,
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
    const winSum: number = Object.values(winMap).reduce(
      (acc, value) => acc + value,
      0,
    );

    // Short circuit.
    // No-op when there is excess win
    // Or stage is not at waitingWin
    if (stage !== GameStage.waitingWin || winSum > currentRound) {
      return fillObj({}, playerID, defaultSrc);
    }

    // Surgery on win options
    // Cannot choose a win that exceed currentRound
    const delta = currentRound - winSum;
    const head = createSource(range(delta + 1));
    const tail = range(delta + 1, currentRound + 1).map((i) => ({
      value: i,
      label: `${i}`,
      disabled: true,
    }));
    const restSrc = head.concat(tail);

    const pairs: Array<[string, IDropdownSource<number>[]]> = playerID.map(
      (ID): [string, IDropdownSource<number>[]] => {
        const selectedWin = winMap[ID];
        const src =
          selectedWin <= 0 || selectedWin == null ? restSrc : defaultSrc;
        return [ID, src];
      },
    );

    return Object.fromEntries(pairs);
  },
);
