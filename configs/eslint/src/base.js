import perfectionist from "eslint-plugin-perfectionist";
import prettier from "eslint-config-prettier/flat";
import { defineConfig } from "eslint/config";
import ts from "typescript-eslint";
import globals from "globals";
import js from "@eslint/js";

import { globalIgnoreConfig } from "./ignore.js";

export const baseConfig = defineConfig([
  globalIgnoreConfig,
  js.configs.recommended,
  ts.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-import-type-side-effects": "error",
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ["eslint.config.js"],
        },
      },
      globals: {
        ...globals.bunBuiltin,
        ...globals.node,
      },
    },
  },
  perfectionist.configs["recommended-line-length"],
  prettier,
]);
