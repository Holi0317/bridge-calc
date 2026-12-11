import type { PayloadAction } from "@reduxjs/toolkit";
import { entrySlice } from "../entry-reducer";

export interface IEntryProps {
  rounds?: number;
  startingRound?: number;
  importOpened?: boolean;
  playerNames?: string[];
}

export type ISetEntryPropsAction = PayloadAction<
  IEntryProps,
  "ENTRY/SET_PROPS"
>;

/**
 * Set rounds for entry options.
 * @param rounds - The rounds to be set
 */
export function setRoundsAction(rounds: number): ISetEntryPropsAction {
  return entrySlice.actions.SET_PROPS({ rounds });
}

/**
 * Set starting round for entry options.
 * @param startingRound - The starting round to be set
 */
export function setStartingRoundAction(
  startingRound: number,
): ISetEntryPropsAction {
  return entrySlice.actions.SET_PROPS({ startingRound });
}

/**
 * Set import player names open state for entry options.
 * @param importOpened - The state to be set
 */
export function setImportOpenAction(
  importOpened: boolean,
): ISetEntryPropsAction {
  return entrySlice.actions.SET_PROPS({ importOpened });
}

/**
 * Set player names that will be in the game for entry options.
 * This action replaces old player names array with new one.
 * This can handle change, add and delete operations.
 * For appending one player only, action ENTRY/ADD_PLAYER can be used.
 * @param playerNames - The array of player names to be replaced
 */
export function setPlayerNamesAction(
  playerNames: string[],
): ISetEntryPropsAction {
  return entrySlice.actions.SET_PROPS({ playerNames });
}
