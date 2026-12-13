import { expect, type Page } from "@playwright/test";

const startTime = Date.UTC(2024, 0, 15, 10, 0, 0);
const endTime = Date.UTC(2024, 0, 15, 12, 0, 0);

const names = {
  p1: "Alice",
  p2: "Bob",
  p3: "Carol",
  p4: "Dave",
};

const scoresAfterOneRound = {
  p1: [10],
  p2: [-1],
  p3: [10],
  p4: [10],
};

const baseGame = {
  id: "visual-regression-game",
  rounds: 4,
  startTime,
  names,
};

export const waitingBidGame = {
  ...baseGame,
  stage: "waitingBid",
  scores: scoresAfterOneRound,
  bid: { p1: 0, p2: 0, p3: 0, p4: 0 },
  currentPlayerOrder: ["p2", "p3", "p4", "p1"],
  currentRound: 2,
};

export const waitingWinGame = {
  ...waitingBidGame,
  stage: "waitingWin",
  bid: { p1: 1, p2: 0, p3: 2, p4: 1 },
  win: { p1: 0, p2: 0, p3: 0, p4: 0 },
};

export const endedGame = {
  ...baseGame,
  rounds: 3,
  stage: "ended",
  endTime,
  scores: {
    p1: [10, 20, 5],
    p2: [-1, 30, 12],
    p3: [10, 0, 21],
    p4: [10, -10, 8],
  },
};

interface VisualOptions {
  currentGame?: object | null;
  dark?: boolean;
  language?: string;
  previousGames?: object[];
  viewport?: { width: number; height: number };
}

export async function openVisualPage(
  page: Page,
  path: string,
  options: VisualOptions = {},
) {
  const {
    currentGame = null,
    dark = false,
    language = "en",
    previousGames = [],
    viewport,
  } = options;

  if (viewport) {
    await page.setViewportSize(viewport);
  }

  // Keep the elapsed-time display stable while allowing normal timers to run.
  await page.clock.setFixedTime(new Date(endTime));

  await page.addInitScript(
    ({ currentGame, dark, language, previousGames }) => {
      localStorage.clear();
      localStorage.setItem(
        "persist:root",
        JSON.stringify({
          currentGame: JSON.stringify(currentGame),
          prevGames: JSON.stringify({
            prevGames: previousGames,
            modalEntry: null,
          }),
          theme: JSON.stringify({ theme: "Pink", dark }),
          _persist: JSON.stringify({ version: 2, rehydrated: true }),
        }),
      );
      localStorage.setItem("i18nextLng", language);
    },
    { currentGame, dark, language, previousGames },
  );

  await page.goto(path);
  await expect(page.locator("main")).toBeVisible();
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

export async function capture(page: Page, name: string) {
  await expect(page).toHaveScreenshot(name, {
    fullPage: true,
    // The version contains the current Git hash, which changes every commit.
    mask: [page.getByText(/\d+\.\d+\.\d+-[0-9a-f]+/)],
  });
}
