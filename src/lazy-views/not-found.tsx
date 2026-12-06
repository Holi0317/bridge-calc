import Loadable from "react-loadable";
import { Loading } from "./loading";

const importer = () => import("../not-found").then((mod) => mod.NotFound);

export const NotFoundView = Loadable({
  loader: importer,
  loading: Loading,
});
