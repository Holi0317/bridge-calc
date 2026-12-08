// `legacy_createStore` is `createStore` without redux 5's runtime deprecation
// warning; the RTK replacement is intentionally out of scope here.
import { legacy_createStore as createStore, Store } from "redux";
import { persistStore } from "redux-persist";
import { rootReducer } from "./root-reducer";
import { devEnhancer, prodEnchancer } from "./enhancer";

export const store = createStore(
  rootReducer,
  import.meta.env.MODE === "production" ? prodEnchancer() : devEnhancer(),
);
// redux-persist's typings predate redux 5: its `persistStore` parameter is
// `Store<any, UnknownAction, unknown>`, and the app's `Actions` union lacks
// UnknownAction's string index signature. The two are compatible at runtime.
export const persistor = persistStore(store as Store);
