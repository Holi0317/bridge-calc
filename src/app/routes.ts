import * as React from "react";
import {
  MenuView,
  EntryView,
  ScoreInputView,
  PrevGamesView,
  GlobalSettingsView,
  NotFoundView,
} from "../lazy-views";
import { GameTitle } from "../score-input/title";
import { titleAugment } from "../utils";

export interface IRoute {
  path?: string;
  name: string;
  component: React.ComponentType<any>;
  title: React.ComponentType<any>;
}

export const routes: IRoute[] = [
  {
    path: "/",
    name: "root",
    component: MenuView,
    title: titleAugment("Bridge calculator"),
  },
  {
    path: "/entry",
    name: "entry",
    component: EntryView,
    title: titleAugment("Entry"),
  },
  {
    path: "/score-input/*",
    name: "score-input",
    component: ScoreInputView,
    title: GameTitle,
  },
  {
    path: "/prev-games",
    name: "prev-games",
    component: PrevGamesView,
    title: titleAugment("Previous games"),
  },
  {
    path: "/global-settings",
    name: "global-settings",
    component: GlobalSettingsView,
    title: titleAugment("Global settings"),
  },
  {
    name: "not-found",
    title: titleAugment("Not found"),
    component: NotFoundView,
  },
];
