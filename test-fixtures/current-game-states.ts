import { GameStage } from "../src/score-input/game-stage";
import { deepFreeze } from "./deep-freeze";
import { IPlayerMap } from "../src/types";
import type {
  IWaitingBidState,
  IWaitingWinState,
  IEndedState,
} from "../src/score-input/reducer/types";

export function genMap<T>(a: T, b: T, c: T, d?: T): IPlayerMap<T> {
  return { a, b, c, d } as IPlayerMap<T>;
}

export const startParams = deepFreeze({
  rounds: 13,
  playerNames: genMap("John", "Mary", "Henry", "Joe"),
  startTime: new Date(0),
  startingRound: 1,
});

export const baseGameState = deepFreeze({
  stage: null,
  id: "testing",
  rounds: 13,
  startTime: 0,
  names: genMap("John", "Mary", "Henry", "Joe"),
  scores: genMap([], [], [], []),
});

export const waitingBidState: Readonly<IWaitingBidState> = deepFreeze({
  ...baseGameState,
  stage: GameStage.waitingBid,
  currentPlayerOrder: ["a", "b", "c", "d"],
  currentRound: 1,
  bid: genMap(0, 0, 0, 0),
});

export const waitingWinState: Readonly<IWaitingWinState> = deepFreeze({
  ...waitingBidState,
  stage: GameStage.waitingWin,
  win: genMap(0, 0, 0, 0),
});

export const endedState: Readonly<IEndedState> = deepFreeze({
  ...baseGameState,
  stage: GameStage.ended,
  endTime: 0,
});
