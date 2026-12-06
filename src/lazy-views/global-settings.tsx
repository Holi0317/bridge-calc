import Loadable from "react-loadable";
import { Loading } from "./loading";

const importer = () =>
  import("../global-settings").then((mod) => mod.GlobalSettings);

export const GlobalSettingsView = Loadable({
  loader: importer,
  loading: Loading,
});
