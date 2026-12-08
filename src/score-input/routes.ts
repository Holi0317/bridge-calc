import { lazy } from "react";
import { CurrentGameTitle } from "./current-game-title";
import { IRoute } from "../app/routes";
import { titleAugment } from "../utils";

export const routes: IRoute[] = [
  {
    path: "/score-input",
    name: "Input",
    component: lazy(() =>
      import("./enter").then((mod) => ({ default: mod.Enter })),
    ),
    title: CurrentGameTitle,
  },
  {
    path: "/score-input/scoreboard",
    name: "Scoreboard",
    component: lazy(() =>
      import("./scoreboard").then((mod) => ({ default: mod.Scoreboard })),
    ),
    title: titleAugment("Scoreboard"),
  },
  {
    path: "/score-input/settings",
    name: "Settings",
    component: lazy(() =>
      import("./settings").then((mod) => ({ default: mod.Settings })),
    ),
    title: titleAugment("Settings"),
  },
];
