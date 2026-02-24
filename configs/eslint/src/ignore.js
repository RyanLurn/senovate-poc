import { globalIgnores } from "eslint/config";

export const globalIgnoreConfig = globalIgnores([
  "**/routeTree.gen.ts",
  "**/eslint.config.js",
  "**/migrations/",
  "**/.tanstack/",
  "**/dist/",
  "**/build/",
]);
