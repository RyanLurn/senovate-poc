import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig } from "eslint/config";
import jsxA11y from "eslint-plugin-jsx-a11y";

import { baseConfig } from "./base.js";

export const reactConfig = defineConfig([
  baseConfig,
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
]);
