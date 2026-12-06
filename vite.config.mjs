import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { defineConfig } from "vitest/config";
import { VitePWA } from "vite-plugin-pwa";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const hash = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
  encoding: "utf8",
}).trim();

export default defineConfig(({ mode }) => ({
  base: "/",
  build: {
    outDir: "dist",
  },
  css: {
    modules: {
      localsConvention: "camelCaseOnly",
    },
  },
  define: {
    global: "globalThis",
    "process.env.NODE_ENV": JSON.stringify(mode),
    VERSION: JSON.stringify(pkg.version),
    HASH: JSON.stringify(hash),
  },
  oxc: {
    jsx: {
      runtime: "classic",
    },
  },
  optimizeDeps: {
    rolldownOptions: {
      transform: {
        jsx: {
          runtime: "classic",
        },
      },
    },
  },
  resolve: {
    alias: {
      lodash: "lodash-es",
      reselect: "reselect/src/index.js",
      "react-i18next": "react-i18next/src/index.js",
      "react-sortable-hoc": "react-sortable-hoc/dist/es6",
    },
  },
  server: {
    port: 9000,
  },
  preview: {
    port: 8080,
  },
  test: {
    environment: "jsdom",
    globals: false,
    include: ["src/**/*.spec.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      reporter: ["text-summary", "html"],
    },
  },
  plugins: [
    VitePWA({
      strategies: "generateSW",
      filename: "sw.js",
      injectRegister: false,
      manifest: false,
      integration: {
        closeBundleOrder: "post",
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,json}"],
        clientsClaim: true,
        skipWaiting: true,
        globIgnores: ["report.html", "404.html", "sw.js", "service-worker.js"],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/report.html/],
      },
    }),
  ],
}));
