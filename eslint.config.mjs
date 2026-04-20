import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{ts,mts,cts,js,mjs,cjs}"],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      prettier,
    ],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // indentation
      indent: ["error", 2, { SwitchCase: 1 }],

      // formatting
      semi: ["error", "always"],
      quotes: ["error", "double"],
      "comma-dangle": ["error", "always-multiline"],

      // spacing
      "object-curly-spacing": ["error", "always"],
      "array-bracket-spacing": ["error", "never"],

      // cleanliness
      "no-trailing-spaces": "error",
      "eol-last": ["error", "always"],

      // structure
      curly: ["error", "all"],
    },
  },

  {
    files: ["tests/**/*.ts"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "@typescript-eslint/no-non-null-assertion": "error",
    },
  },
]);
