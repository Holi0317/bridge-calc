import type { PayloadAction } from "@reduxjs/toolkit";
import { IPlayerMap } from "../../types";
import { currentGameSlice } from "../reducer/reducer";

export interface IStartActionPayload {
  rounds: number;
  playerNames: IPlayerMap<string>;
  startTime: number;
  startingRound: number;
  id: string;
}

export type IStartAction = PayloadAction<
  IStartActionPayload,
  "CURRENT_GAME/START"
>;

/**
 * Start a new game that overrides existing game.
 *
 * @param rounds - Total number of rounds in the whole game.
 * @param playerNames - Player names in the game. Each player will get an unique ID when game starts.
 * Ordering of the names will be used as the player order for first round.
 * @param startingRound - The round to start from
 */
export function startAction(
  rounds: number,
  playerNames: string[],
  startingRound: number,
): IStartAction {
  return currentGameSlice.actions.START(rounds, playerNames, startingRound);
}
