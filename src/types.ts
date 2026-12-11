import { Dispatch as ReduxDispatch } from "redux";
import { GameState } from "./score-input/reducer";
import { IEntryState, entrySlice } from "./entry/entry-reducer";
import { ISettingsState, settingsSlice } from "./score-input/settings/reducer";
import {
  IPrevGamesState,
  prevGamesSlice,
} from "./prev-games/prev-games-reducer";
import {
  IToastSingletonState,
  toastSingletonSlice,
} from "./toast-singleton/toast-singleton-reducer";
import { IThemeState, themeSlice } from "./theme/theme-reducer";
import { currentGameSlice } from "./score-input/reducer/reducer";

export interface IPlayerMap<T> {
  [playerID: string]: T;
}

export interface IRootState {
  currentGame: GameState;
  entry: IEntryState;
  gameSettings: ISettingsState;
  prevGames: IPrevGamesState;
  toastSingleton: IToastSingletonState;
  theme: IThemeState;
}

type SliceActions<
  T extends {
    actions: Record<string, (...args: never[]) => { type: string }>;
  },
> = ReturnType<T["actions"][keyof T["actions"]]>;

export type Actions =
  | SliceActions<typeof currentGameSlice>
  | SliceActions<typeof entrySlice>
  | SliceActions<typeof settingsSlice>
  | SliceActions<typeof prevGamesSlice>
  | SliceActions<typeof toastSingletonSlice>
  | SliceActions<typeof themeSlice>;

export type Dispatch = ReduxDispatch<Actions>;
