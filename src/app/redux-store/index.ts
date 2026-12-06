// `legacy_createStore` is `createStore` without redux 5's runtime deprecation
// warning; the RTK replacement is intentionally out of scope here.
import { legacy_createStore as createStore } from "redux";
import { persistStore } from "redux-persist";
import { rootReducer } from "./root-reducer";
import { devEnhancer, prodEnchancer } from "./enhancer";

export const store = createStore(
  rootReducer,
  import.meta.env.MODE === "production" ? prodEnchancer() : devEnhancer()
);
export const persistor = persistStore(store);
