import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default tseslint.config(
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

  // Plain JavaScript: CommonJS/ESM config files and stray JS sources.
  {
    files: ["**/*.{js,cjs,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      ...js.configs.recommended.rules,
      // Ported from the old .eslintrc.yml.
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
      yoda: ["error", "never", { exceptRange: true }],
      "no-console": "off",
    },
  },

  // postcss.config.js is CommonJS.
  {
    files: ["postcss.config.js"],
    languageOptions: { sourceType: "commonjs" },
  },

  // TypeScript: sources, typings, and typed config files (e2e, playwright).
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // Ported from the old tslint.json.
      "no-duplicate-imports": "error",
      "prefer-object-spread": "error",
      // Deliberately weaker than the full recommended set: TSLint never
      // enforced `any` bans, and this pre-strict codebase leans on them.
      "@typescript-eslint/no-explicit-any": "off",
      // `({ key, ...rest })` omit patterns are idiomatic here.
      "@typescript-eslint/no-unused-vars": [
        "error",
        { ignoreRestSiblings: true },
      ],
      "prefer-template": "warn", // tslint: prefer-template (allow-single-concat not portable)
      "no-return-await": "warn",
      "no-console": "off",
    },
  },
  // Declaration files: ambient declarations are intentionally unused.
  {
    files: ["**/*.d.ts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
    },
  },

  // Late overrides so they win over the recommended set above.
  {
    files: ["**/*.{js,cjs,mjs}"],
    rules: {
      // CommonJS configs legitimately use require().
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // Keep Prettier authoritative for formatting.
  prettier
);
