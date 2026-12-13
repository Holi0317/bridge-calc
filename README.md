# Bridge calc

A simple calculator for German Bridge

[Stable release](https://bridge.holi0317.net)

[Staging release](https://main-bridge-calc.hollis-wu.workers.dev/) (deploy from main branch)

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

## Release

Release preparation must start from a clean, up-to-date `main` checkout. Authenticate the GitHub CLI with `gh auth login`, and configure the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets for deployment.

```sh
mise run release:prepare 2.3.0
```

The task creates a release branch, bumps `package.json`, and opens a pull request. After the required checks pass, squash-merge the PR, then publish it:

```sh
git switch main
mise run release:publish 2.3.0
```

The publish task fast-forwards `main`, verifies the merged version, pushes the `v2.3.0` tag, and creates a GitHub Release with generated notes. The tag triggers CI, build, and visual tests; a successful pipeline deploys the release to Cloudflare.

## Bug report

Report bug on [GitHub issue tracker](https://github.com/holi0317/bridge-calc/issues)
