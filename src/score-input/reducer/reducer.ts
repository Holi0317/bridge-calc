import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { GameStage } from "../game-stage";
import { skip } from "./skip";
import { start } from "./start";
import { winHandler } from "./win-handler";
import { changePlayersHandler } from "./change-players-handler";
import { toWaitingBidState, toWaitingWinState } from "./converter";
import { bidWinGenerator } from "./bid-win-generator";
import { GameState } from "./types";
import { cuid } from "../../utils";
import type { IPlayerMap } from "../../types";
import type { IChangePlayersActionPayload } from "../actions/change-players";
import type { ISkipActionPayload } from "../actions/skip";
import type { IStartActionPayload } from "../actions/start";
import type { IWinActionPayload } from "../actions/win";

function namesToMap(playerNames: string[]): IPlayerMap<string> {
  const result: IPlayerMap<string> = {};
  playerNames.forEach((name) => {
    result[cuid()] = name;
  });
  return result;
}

export const currentGameSlice = createSlice({
  name: "CURRENT_GAME",
  initialState: null as GameState,
  reducers: {
    START: {
      reducer: (_state, action: PayloadAction<IStartActionPayload>) =>
        start(action.payload),
      prepare(rounds: number, playerNames: string[], startingRound: number) {
        return {
          payload: {
            rounds,
            playerNames: namesToMap(playerNames),
            startTime: Date.now(),
            startingRound,
            id: cuid(),
          },
        };
      },
    },
    REPLACE_CURRENT_GAME: (_state, action: PayloadAction<GameState>) =>
      action.payload,
    SKIP: {
      reducer: (state, action: PayloadAction<ISkipActionPayload>) => {
        if (state === null || state.stage === GameStage.ended) return;
        return skip(state, action.payload.times, action.payload.time);
      },
      prepare(times: number) {
        return { payload: { times, time: Date.now() } };
      },
    },
    SET_BID: (state, action: PayloadAction<IPlayerMap<number>>) => {
      if (state === null || state.stage === GameStage.ended) return;
      state.bid = action.payload;
    },
    SET_WIN: (state, action: PayloadAction<IPlayerMap<number>>) => {
      if (state === null || state.stage === GameStage.ended) return;
      return { ...toWaitingWinState(state), win: action.payload };
    },
    BID: (state, action: PayloadAction<IPlayerMap<number> | undefined>) => {
      if (state === null || state.stage === GameStage.ended) return;
      return {
        ...state,
        stage: GameStage.waitingWin,
        bid: action.payload || state.bid,
        win: bidWinGenerator(Object.keys(state.names)),
      };
    },
    WIN: {
      reducer: (state, action: PayloadAction<IWinActionPayload>) => {
        if (state === null || state.stage === GameStage.ended) return;
        return winHandler(state, action.payload);
      },
      prepare(win?: IPlayerMap<number>) {
        return { payload: { win, time: Date.now() } };
      },
    },
    UNDO: {
      reducer: (state) => {
        if (
          state === null ||
          state.stage === GameStage.ended ||
          state.stage === GameStage.waitingBid
        ) {
          return;
        }
        return toWaitingBidState(state);
      },
      prepare() {
        return { payload: undefined };
      },
    },
    CHANGE_PLAYERS: {
      reducer: (state, action: PayloadAction<IChangePlayersActionPayload>) => {
        if (state === null || state.stage === GameStage.ended) return;
        return changePlayersHandler(state, action.payload);
      },
      prepare(newNames: IPlayerMap<string>, maker: string, rounds: number) {
        return {
          payload: { newNames, maker, rounds, time: Date.now() },
        };
      },
    },
  },
});

export const currentGameReducer = currentGameSlice.reducer;
