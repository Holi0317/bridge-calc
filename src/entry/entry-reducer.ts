import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IEntryProps } from "./actions/set-entry-props";

export interface IEntryState {
  rounds: number;
  startingRound: number;
  playerNames: string[];
  importOpened: boolean;
}

const defaultState: IEntryState = {
  importOpened: false,
  playerNames: ["John", "Mary", "Henry", "Joe"],
  rounds: 13,
  startingRound: 1,
};

/**
 * Adjust the selected rounds after changing the number of players.
 * See entry-reducer.spec.ts for expected results.
 */
function playerNameAction(state: IEntryState, previousPlayerNum: number) {
  const newPlayerNum = state.playerNames.length;
  const newRounds = Math.floor(52 / newPlayerNum);
  const oldRounds = Math.floor(52 / previousPlayerNum);

  if (newPlayerNum > previousPlayerNum && newRounds <= state.rounds) {
    // Add player and currently selected rounds is too large
    state.rounds = newRounds;
  } else if (newPlayerNum < previousPlayerNum && state.rounds === oldRounds) {
    // Remove player and currently selected rounds is at maximum (i.e. default)
    state.rounds = newRounds;
  }
}

export const entrySlice = createSlice({
  name: "ENTRY",
  initialState: defaultState,
  reducers: {
    SET_PROPS: {
      reducer: (state, action: PayloadAction<IEntryProps>) => {
        const previousPlayerNum = state.playerNames.length;
        Object.assign(state, action.payload);
        if (state.startingRound > state.rounds) {
          state.startingRound = 1;
        }
        playerNameAction(state, previousPlayerNum);
      },
      prepare(props: IEntryProps) {
        return { payload: props };
      },
    },
    ADD_PLAYER: (state, action: PayloadAction<string>) => {
      const previousPlayerNum = state.playerNames.length;
      state.playerNames.push(action.payload);
      playerNameAction(state, previousPlayerNum);
    },
    RESET: {
      reducer: () => defaultState,
      prepare() {
        return { payload: undefined };
      },
    },
  },
});

export const entryReducer = entrySlice.reducer;
