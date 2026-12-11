import { beforeEach, describe, expect, test } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import { combineReducers, Store } from "redux";
import { persistStore } from "redux-persist";
import { currentGameReducer } from "../../score-input/reducer";
import { startAction } from "../../score-input/actions/start";
import { setBidAction } from "../../score-input/actions/set-bid";
import { bidAction } from "../../score-input/actions/bid";
import { toastSingletonReducer } from "../../toast-singleton/toast-singleton-reducer";
import { entryReducer } from "../../entry/entry-reducer";
import { settingsReducer } from "../../score-input/settings/reducer";
import { prevGamesReducer } from "../../prev-games/prev-games-reducer";
import { saveGameAction } from "../../prev-games/actions/save-game";
import { themeReducer } from "../../theme/theme-reducer";
import { setThemeAction } from "../../theme/actions/set-theme";
import { toggleDarkAction } from "../../theme/actions/toggle-dark";
import { rootReducer } from "./root-reducer";
import { EntryActions } from "../../entry/actions";
import { GameSettingsActions } from "../../score-input/settings/actions";
import { IRootState } from "../../types";
import { PersistPartial } from "redux-persist/es/persistReducer";

const PERSIST_KEY = "persist:root";

/**
 * Raw reducer tree without redux-persist wrappers.
 * Used to build representative state with real actions, as production would
 * have before it is written to storage.
 */
function buildCaptureStore() {
  return configureStore({
    reducer: combineReducers({
      entry: entryReducer,
      gameSettings: settingsReducer,
      currentGame: currentGameReducer,
      prevGames: prevGamesReducer,
      toastSingleton: toastSingletonReducer,
      theme: themeReducer,
    }),
  });
}

/**
 * Serialize state the way redux-persist's createPersistoid does:
 * one `persist:<key>` entry containing an object of per-key serialized
 * substates, plus the `_persist` metadata.
 */
function serializePersistedState(
  state: IRootState,
  { version, rehydrated }: { version: number; rehydrated: boolean },
) {
  const persisted = {
    currentGame: JSON.stringify(state.currentGame),
    prevGames: JSON.stringify(state.prevGames),
    theme: JSON.stringify(state.theme),
    _persist: JSON.stringify({ version, rehydrated }),
  };
  return JSON.stringify(persisted);
}

/**
 * Build a representative in-play state through the real reducers:
 * a started game with bids set (waitingWin stage), a saved previous game,
 * and a non-default theme.
 */
async function buildProductionState() {
  const store = buildCaptureStore();
  store.dispatch(startAction(8, ["Alice", "Bob"], 0));
  const startedState = store.getState().currentGame!;
  const playerIDs = Object.keys(startedState.names);
  store.dispatch(setBidAction({ [playerIDs[0]]: 1, [playerIDs[1]]: 2 }));
  store.dispatch(bidAction());
  store.dispatch(saveGameAction(store.getState().currentGame));
  store.dispatch(setThemeAction("Ocean"));
  store.dispatch(toggleDarkAction());
  return store.getState();
}

function seedStorage(serialized: string) {
  window.localStorage.setItem(PERSIST_KEY, serialized);
}

/**
 * Create the app store with the real root (persisted) reducer and wait until
 * redux-persist finished rehydrating it.
 */
function rehydrateStore(): Promise<{
  store: Store<IRootState & PersistPartial>;
  persistor: ReturnType<typeof persistStore>;
}> {
  const store = configureStore({ reducer: rootReducer });
  return new Promise((resolve) => {
    const persistor = persistStore(store as unknown as Store, {}, () =>
      resolve({
        store: store as Store<IRootState & PersistPartial>,
        persistor,
      }),
    );
  });
}

describe("redux-persist rehydration", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("Existing v2 production data rehydrates without loss", async () => {
    const state = await buildProductionState();
    seedStorage(
      serializePersistedState(state, { version: 2, rehydrated: true }),
    );
    const before = window.localStorage.getItem(PERSIST_KEY);

    const { store, persistor } = await rehydrateStore();
    const actual = store.getState();

    // Persisted slices survive byte-for-byte
    expect(actual.currentGame).toEqual(state.currentGame);
    expect(actual.currentGame!.stage).toBe("waitingWin");
    expect(actual.prevGames).toEqual(state.prevGames);
    expect(actual.prevGames.prevGames).toHaveLength(1);
    expect(actual.theme).toEqual({ theme: "Ocean", dark: true });

    // Non-persisted slices fall back to their defaults
    expect(actual.entry).toEqual(
      entryReducer(undefined, { type: "@@INIT" } as unknown as EntryActions),
    );
    expect(actual.gameSettings).toEqual(
      settingsReducer(undefined, {
        type: "@@INIT",
      } as unknown as GameSettingsActions),
    );

    // Persisted data round-trips: flushing writes back identical substates
    await persistor.flush();
    const rewritten = JSON.parse(window.localStorage.getItem(PERSIST_KEY)!);
    const original = JSON.parse(before!);
    for (const key of ["currentGame", "prevGames", "theme"]) {
      expect(rewritten[key]).toBe(original[key]);
    }
  });

  test("Existing v1 data migrates theme and keeps games", async () => {
    const state = await buildProductionState();
    const v1State = {
      ...state,
      theme: { theme: "default" },
    };
    seedStorage(
      serializePersistedState(v1State as IRootState, {
        version: 1,
        rehydrated: true,
      }),
    );

    const { store } = await rehydrateStore();
    const actual = store.getState();

    expect(actual.currentGame).toEqual(v1State.currentGame);
    expect(actual.prevGames).toEqual(v1State.prevGames);
    // Migration resets the theme to the v2 default
    expect(actual.theme).toEqual({ theme: "Pink", dark: false });
  });

  test("Empty storage boots with fresh defaults", async () => {
    const { store } = await rehydrateStore();
    const actual = store.getState();

    expect(actual.currentGame).toBeNull();
    expect(actual.prevGames.prevGames).toEqual([]);
    expect(actual.theme).toEqual({ theme: "Pink", dark: false });
  });
});
