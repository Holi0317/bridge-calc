import type { PayloadAction } from "@reduxjs/toolkit";
import { GameState } from "../../score-input/reducer";
import { PrevGameEntry } from "../types";
import { gameStateToPrevGame } from "../converter";
import { prevGamesSlice } from "../prev-games-reducer";

export type ISaveGameAction = PayloadAction<
  PrevGameEntry | null,
  "PREV_GAMES/SAVE_GAME"
>;

/**
 * Save current game to prevGame state.
 * If the game already exist, this will change the content of the game in state.
 * Otherwise, the game will be appended to the last element of the array in the list state.
 * If given state is null, no-op will happen.
 * @param state - Game state to be saved
 */
export function saveGameAction(state: GameState): ISaveGameAction {
  return prevGamesSlice.actions.SAVE_GAME(
    state === null ? null : gameStateToPrevGame(state),
  );
}
