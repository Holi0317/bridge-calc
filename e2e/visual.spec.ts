import { expect, test } from "@playwright/test";
import {
  capture,
  endedGame,
  openVisualPage,
  waitingBidGame,
  waitingWinGame,
} from "./fixtures";

const mobile = { width: 390, height: 844 };

test("main menu", async ({ page }) => {
  await openVisualPage(page, "/");
  await expect(page.getByText("New Game", { exact: true })).toBeVisible();
  await capture(page, "main-menu-desktop.png");
});

test("main menu with resumable game", async ({ page }) => {
  await openVisualPage(page, "/", { currentGame: waitingBidGame });
  await expect(page.getByText("Continue", { exact: true })).toBeVisible();
  await capture(page, "main-menu-continue-desktop.png");
});

test("new game with expanded options", async ({ page }) => {
  await openVisualPage(page, "/entry");

  const playerInputs = page.locator("main").getByRole("textbox");
  await expect(playerInputs).toHaveCount(4);
  for (const [index, name] of ["Alice", "Bob", "Carol", "Dave"].entries()) {
    // Fills must be serial: each field is filled in order before the screenshot.
    // eslint-disable-next-line no-await-in-loop
    await playerInputs.nth(index).fill(name);
  }

  await page.getByRole("button", { name: "Options" }).click();
  // Select the floating <label>: plain text matching would also hit the
  // outline notch's hidden <span> inside the Select.
  await expect(
    page.locator("label", { hasText: "Number of rounds" }),
  ).toBeVisible();
  await capture(page, "new-game-options-desktop.png");
});

test("bid entry", async ({ page }) => {
  await openVisualPage(page, "/score-input", {
    currentGame: waitingBidGame,
  });
  await expect(page.getByText("Time: 02:00:00", { exact: true })).toBeVisible();
  // See "new game with expanded options" for why the floating <label> is used.
  await expect(
    page.locator("label", { hasText: "Bid for Alice" }),
  ).toBeVisible();
  await capture(page, "bid-entry-desktop.png");
});

test("win entry", async ({ page }) => {
  await openVisualPage(page, "/score-input", {
    currentGame: waitingWinGame,
  });
  // See "new game with expanded options" for why the floating <label> is used.
  await expect(
    page.locator("label", { hasText: "Win for Alice" }),
  ).toBeVisible();
  await capture(page, "win-entry-desktop.png");
});

test("populated scoreboard", async ({ page }) => {
  await openVisualPage(page, "/score-input/scoreboard", {
    currentGame: endedGame,
  });
  await expect(page.getByText("Total score", { exact: true })).toBeVisible();
  await expect(page.getByText("Round 3", { exact: true })).toBeVisible();
  await capture(page, "scoreboard-desktop.png");
});

test("game settings", async ({ page }) => {
  await openVisualPage(page, "/score-input/settings", {
    currentGame: waitingBidGame,
  });
  await expect(page.getByText("Edit players", { exact: true })).toBeVisible();
  await expect(page.getByText("Skip rounds", { exact: true })).toBeVisible();
  await capture(page, "game-settings-desktop.png");
});

test("previous games", async ({ page }) => {
  await openVisualPage(page, "/prev-games", {
    previousGames: [endedGame],
  });
  await expect(
    page.getByText("Game on 15 Jan 2024", { exact: true }),
  ).toBeVisible();
  await capture(page, "previous-games-desktop.png");
});

test("previous game details", async ({ page }) => {
  await openVisualPage(page, "/prev-games", {
    previousGames: [endedGame],
  });
  await page.getByText("Game on 15 Jan 2024", { exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByText("Previous game details", { exact: true }),
  ).toBeVisible();
  await capture(page, "previous-game-details-desktop.png");
});

test("global settings", async ({ page }) => {
  await openVisualPage(page, "/global-settings");
  await expect(page.getByText("Use dark theme", { exact: true })).toBeVisible();
  await capture(page, "global-settings-light-desktop.png");
});

test("dark global settings", async ({ page }) => {
  await openVisualPage(page, "/global-settings", { dark: true });
  await expect(page.getByText("Use dark theme", { exact: true })).toBeVisible();
  await capture(page, "global-settings-dark-desktop.png");
});

test("Traditional Chinese global settings", async ({ page }) => {
  await openVisualPage(page, "/global-settings", { language: "zh-tw" });
  await expect(page.getByText("全域設定", { exact: true })).toBeVisible();
  await capture(page, "global-settings-zh-tw-desktop.png");
});

test("mobile main menu", async ({ page }) => {
  await openVisualPage(page, "/", { viewport: mobile });
  await expect(page.getByText("New Game", { exact: true })).toBeVisible();
  await capture(page, "main-menu-mobile.png");
});

test("mobile populated scoreboard", async ({ page }) => {
  await openVisualPage(page, "/score-input/scoreboard", {
    currentGame: endedGame,
    viewport: mobile,
  });
  await expect(page.getByText("Total score", { exact: true })).toBeVisible();
  await capture(page, "scoreboard-mobile.png");
});

test("mobile previous game details", async ({ page }) => {
  await openVisualPage(page, "/prev-games", {
    previousGames: [endedGame],
    viewport: mobile,
  });
  await page.getByText("Game on 15 Jan 2024", { exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByText("Previous game details", { exact: true }),
  ).toBeVisible();
  await capture(page, "previous-game-details-mobile.png");
});
