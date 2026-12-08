import { lazy } from "react";

export const NotFoundView = lazy(() =>
  import("../not-found").then((mod) => ({ default: mod.NotFound })),
);
