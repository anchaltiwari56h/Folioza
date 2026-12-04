
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
    globalIgnores([
        "dist/",
        "**/node_modules/",
        "backend/node_modules/",
    ]),

    // Frontend: React + browser environment
    {
        files: ["src/**/*.{js,jsx}"],
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            globals: globals.browser,
            parserOptions: {
                ecmaFeatures: { jsx: true },
            },
        },
    },

    // Backend: Node.js + CommonJS environment
    {
        files: ["backend/**/*.{js,cjs}"],
        extends: [
            js.configs.recommended,
        ],
        languageOptions: {
            globals: globals.node,
        },
    },
]);
