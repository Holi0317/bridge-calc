import { lazy } from "react";

export const GlobalSettingsView = lazy(() =>
  import("../global-settings").then((mod) => ({ default: mod.GlobalSettings })),
);
