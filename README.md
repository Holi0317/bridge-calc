# Bridge calc

A simple calculator for German Bridge

[Stable release](https://bridge.holi0317.net)

## Overview

Bridge calc helps to calculate score for a German Bridge game.

## Visual regression tests

The production visual suite runs Chromium in a pinned Playwright Linux container so local and CI screenshots use the same rendering environment. Docker is required.

```sh
pnpm test:visual
```

The command installs the container's dependencies, builds the production app, starts Vite Preview, and compares the critical routes and representative theme, language, and mobile states with the baselines in `e2e/__screenshots__`.

After an intentional visual change, regenerate and review every changed image before committing it:

```sh
pnpm test:visual:update
```

Playwright writes failure screenshots, image diffs, traces, and its HTML report to ignored `test-results/` and `playwright-report/` directories. CI uploads these diagnostics when the visual job fails.

## Bug report

Report bug on [GitHub issue tracker](https://github.com/holi0317/bridge-calc/issues)
