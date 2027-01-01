import js from "@eslint/js";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import { defineConfig, globalIgnores } from "eslint/config";
import tsdoc from "eslint-plugin-tsdoc";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", "coverage/", "*.js", "*.config.*"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  comments.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: { parserOptions: { projectService: true } },
    plugins: { tsdoc },
    rules: {
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@eslint-community/eslint-comments/require-description": "error",
      "tsdoc/syntax": "warn",
    },
  }
);
