import { lazy } from "react";

export const MenuView = lazy(() =>
  import("../main-menu").then((mod) => ({ default: mod.Menu })),
);
