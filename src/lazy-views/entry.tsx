import { lazy } from "react";

export const EntryView = lazy(() =>
  import("../entry").then((mod) => ({ default: mod.Entry })),
);
