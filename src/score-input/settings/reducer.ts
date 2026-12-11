import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { GameStage } from "../game-stage";
import { cuid } from "../../utils";
import type { IPlayerMap } from "../../types";
import type { IAddNameAction } from "./actions/add-name";
import type { IInitSettingsAction } from "./actions/init-settings";
import type { ISetMakerAction } from "./actions/set-maker";
import type { ISetNamesAction } from "./actions/set-names";
import type { IToggleExpandAction } from "./actions/toggle-expand";
import { PANEL } from "./panel";

export interface ISettingsState {
  /**
   * Player ID of currently selected maker.
   * If null, no maker is selected or the game is not running.
   */
  maker: string | null;
  /**
   * If maker has changed by user or not.
   * By default, this value is false.
   */
  makerDirty: boolean;
  /**
   * New player map.
   */
  names: IPlayerMap<string>;
  /**
   * State which panel is expanded now.
   * If null, no panel is expanded.
   */
  expandedPanel: PANEL | null;
}

const defaultState: ISettingsState = {
  maker: null,
  makerDirty: false,
  names: {},
  expandedPanel: null,
};

export const settingsSlice = createSlice({
  name: "GAME_SETTINGS",
  initialState: defaultState,
  reducers: {
    INIT_SETTINGS: {
      reducer: (
        _state,
        action: PayloadAction<IInitSettingsAction["payload"]>,
      ) => {
        const gameState = action.payload;
        if (gameState === null || gameState.stage === GameStage.ended) {
          return defaultState;
        }
        return {
          ...defaultState,
          maker: gameState.currentPlayerOrder[0],
          names: gameState.names,
        };
      },
      prepare(state: IInitSettingsAction["payload"]) {
        return { payload: state };
      },
    },
    SET_MAKER: {
      reducer: (state, action: PayloadAction<ISetMakerAction["payload"]>) => {
        state.makerDirty = true;
        state.maker = action.payload;
      },
      prepare(maker: string) {
        return { payload: maker };
      },
    },
    SET_NAMES: {
      reducer: (state, action: PayloadAction<ISetNamesAction["payload"]>) => {
        state.names = action.payload;
      },
      prepare(newNames: IPlayerMap<string>) {
        return { payload: newNames };
      },
    },
    ADD_NAME: {
      reducer: (state, action: PayloadAction<IAddNameAction["payload"]>) => {
        state.names[action.payload.ID] = action.payload.name;
      },
      prepare(name: string) {
        return { payload: { name, ID: cuid() } };
      },
    },
    TOGGLE_SETTING_PANEL: {
      reducer: (
        state,
        action: PayloadAction<IToggleExpandAction["payload"]>,
      ) => {
        state.expandedPanel =
          action.payload === state.expandedPanel ? null : action.payload;
      },
      prepare(panel: PANEL) {
        return { payload: panel };
      },
    },
  },
});

export const settingsReducer = settingsSlice.reducer;
