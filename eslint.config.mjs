// @ts-check
import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import css from "@eslint/css";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig(
  {
    ignores: [
      "dist/",
      "coverage/",
      "playwright-report/",
      "test-results/",
      ".wrangler/",
      "node_modules/",
      "src/app/locals/",
    ],
  },

  // Shared base for plain JavaScript and TypeScript sources.
  {
    files: ["**/*.{js,cjs,mjs,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      ...js.configs.recommended.rules,
      // Superseded by @typescript-eslint/no-unused-vars, which the
      // recommended set below applies to every file here.
      "no-unused-vars": "off",
      "array-callback-return": "error",
      "dot-location": ["warn", "property"],
      "dot-notation": "error",
      eqeqeq: ["error", "smart"],
      "guard-for-in": "error",
      "no-alert": "error",
      "no-else-return": "warn",
      "no-lone-blocks": "error",
      "no-loop-func": "error",
      "no-multi-str": "error",
      "no-return-assign": "error",
      "no-template-curly-in-string": "warn",
      "no-await-in-loop": "warn",
      "no-throw-literal": "error",
      "prefer-const": "error",
      "prefer-object-spread": "error",
      "prefer-promise-reject-errors": "error",
      "prefer-template": "warn",
      "no-return-await": "warn",
      yoda: ["error", "never", { exceptRange: true }],
      "no-console": "off",
    },
  },

  ...tseslint.configs.recommended,

  // TypeScript-specific deltas.
  {
    files: ["**/*.{ts,tsx}"],
    // eslint-plugin-react-hooks' export predates the flat Plugin shape.
    plugins: {
      "react-hooks": /** @type {import("eslint").ESLint.Plugin} */ (reactHooks),
    },
    rules: {
      "no-duplicate-imports": "error",
      // Deliberately weaker than the full recommended set: `any` is
      // tolerated where a typed boundary would be ceremony.
      "@typescript-eslint/no-explicit-any": "off",
      // `({ key, ...rest })` omit patterns are idiomatic here.
      "@typescript-eslint/no-unused-vars": [
        "error",
        { ignoreRestSiblings: true },
      ],
      // Hooks migration (br-c5i.23): enforce hooks rules on TS sources.
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },

  // Declaration files: ambient declarations are intentionally unused.
  {
    files: ["**/*.d.ts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
    },
  },

  // CommonJS configs legitimately use require().
  {
    files: ["**/*.{js,cjs,mjs}"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // CSS: correctness-focused rules only; Prettier handles formatting.
  {
    ...css.configs.recommended,
    files: ["**/*.css"],
    language: "css/css",
    rules: {
      ...css.configs.recommended.rules,
      // Legacy MUI v1 overrides rely on !important.
      "css/no-important": "off",
      // Theme custom properties are assigned from JS at runtime
      // (src/theme/selectors/css-props.ts), not from any stylesheet.
      "css/no-invalid-properties": ["error", { allowUnknownVariables: true }],
    },
  },

  // Keep Prettier authoritative for formatting.
  prettier,
);
