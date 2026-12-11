import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { PrevGameEntry } from "./types";

export interface IPrevGamesState {
  /**
   * Array of game entries played in the past or currently playing
   */
  prevGames: PrevGameEntry[];
  /**
   * The index of game entry modal is currently showing.
   * Or null, which means no entry should be show now.
   */
  modalEntry: number | null;
}

const defaultState: IPrevGamesState = {
  prevGames: [],
  modalEntry: null,
};

export const prevGamesSlice = createSlice({
  name: "PREV_GAMES",
  initialState: defaultState,
  reducers: {
    ADD_GAME: (state, action: PayloadAction<PrevGameEntry>) => {
      state.prevGames.push(action.payload);
    },
    DELETE_GAME: {
      reducer: (state, action: PayloadAction<number>) => {
        state.prevGames.splice(action.payload, 1);
      },
      prepare(index: number) {
        return { payload: index };
      },
    },
    SAVE_GAME: {
      reducer: (state, action: PayloadAction<PrevGameEntry | null>) => {
        const entry = action.payload;
        if (entry === null) return;
        const index = state.prevGames.findIndex((game) => game.id === entry.id);
        if (index === -1) {
          state.prevGames.push(entry);
        } else {
          state.prevGames[index] = entry;
        }
      },
      prepare(entry: PrevGameEntry | null) {
        return { payload: entry };
      },
    },
    SET_GAME_MODAL: {
      reducer: (state, action: PayloadAction<number | null>) => {
        state.modalEntry = action.payload;
      },
      prepare(index: number | null) {
        return { payload: index };
      },
    },
    RESET_GAMES: {
      reducer: () => defaultState,
      prepare() {
        return { payload: undefined };
      },
    },
  },
});

export const prevGamesReducer = prevGamesSlice.reducer;
