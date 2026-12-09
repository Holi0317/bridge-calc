import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";

const playwrightVersion = "1.65.2";
const pnpmVersion = "12.23.0";
const root = path.resolve(import.meta.dirname, "..");
const gitCommonDir = path.resolve(
  root,
  execFileSync("git", ["rev-parse", "--git-common-dir"], {
    cwd: root,
    encoding: "utf8",
  }).trim(),
);
const forwardedArgs = process.argv.slice(2);

function shellQuote(value: string) {
  return `'${value.replaceAll("'", `'"'"'`)}'`;
}

const playwrightArgs = forwardedArgs.map(shellQuote).join(" ");
const command = [
  `npm install --global pnpm@${pnpmVersion}`,
  "pnpm config set store-dir /pnpm/store",
  "pnpm install --frozen-lockfile",
  "pnpm run build",
  `pnpm exec playwright test${playwrightArgs ? ` ${playwrightArgs}` : ""}`,
].join(" && ");

const result = spawnSync(
  "docker",
  [
    "run",
    "--rm",
    "--init",
    "--volume",
    `${root}:/work`,
    "--volume",
    `${gitCommonDir}:${gitCommonDir}`,
    "--volume",
    "bridge-calc-visual-node-modules:/work/node_modules",
    "--volume",
    "bridge-calc-visual-pnpm-store:/pnpm/store",
    "--workdir",
    "/work",
    `mcr.microsoft.com/playwright:v${playwrightVersion}-noble`,
    "bash",
    "-lc",
    command,
  ],
  { stdio: "inherit" },
);

if (result.error) {
  throw result.error;
}

process.exitCode = result.status ?? 1;
