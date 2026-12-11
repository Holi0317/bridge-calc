import { combineReducers } from "@reduxjs/toolkit";
import { createMigrate, persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";
import { migrations } from "./migrations";
import { currentGameReducer } from "../../score-input/reducer";
import { toastSingletonReducer } from "../../toast-singleton/toast-singleton-reducer";
import { entryReducer } from "../../entry/entry-reducer";
import { settingsReducer } from "../../score-input/settings/reducer";
import { prevGamesReducer } from "../../prev-games/prev-games-reducer";
import { themeReducer } from "../../theme/theme-reducer";

const persistConfig = {
  key: "root",
  version: 2,
  debug: import.meta.env.MODE === "development",
  whitelist: ["prevGames", "currentGame", "theme"],
  storage,
  migrate: createMigrate(migrations, {
    debug: import.meta.env.MODE === "development",
  }),
};

const appReducer = combineReducers({
  entry: entryReducer,
  gameSettings: settingsReducer,
  currentGame: currentGameReducer,
  prevGames: prevGamesReducer,
  toastSingleton: toastSingletonReducer,
  theme: themeReducer,
});

export const rootReducer = persistReducer(persistConfig, appReducer);
