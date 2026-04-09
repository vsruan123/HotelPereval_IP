import css from "@eslint/css";
import js from "@eslint/js";
import json from "@eslint/json";
import { defineConfig } from "eslint/config";
import globals from "globals";
// additional plugins
import prettierConfig from "eslint-config-prettier";
import htmlPlugin from "eslint-plugin-html";
import importX from "eslint-plugin-import-x";
import prettierPlugin from "eslint-plugin-prettier";
import unicorn from "eslint-plugin-unicorn";

export default defineConfig([
    {
        ignores: ["node_modules/", "dist/", "build/", "package-lock.json"],
    },
    {
        files: ["**/*.js", "**/*.html"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            parserOptions: {
                ecmaVersion: 2022,
                sourceType: "module",
            },
        },
        plugins: {
            js,
            prettier: prettierPlugin,
            html: htmlPlugin,
            import: importX,
            unicorn: unicorn,
        },
        rules: {
            ...js.configs.recommended.rules,
            ...unicorn.configs["recommended"].rules,
            "unicorn/prevent-abbreviations": "off",
            "import/no-unresolved": "error",
            "import/no-duplicates": "warn",
            "import/order": [
                "warn",
                {
                    groups: ["builtin", "external", "internal"],
                    "newlines-between": "always",
                },
            ],
            "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
            "prefer-const": "error",
            "no-var": "error",
            "prettier/prettier": "error",
            ...prettierConfig.rules,
        },
    },
    {
        files: ["**/*.json"],
        plugins: { json },
        language: "json/json",
        rules: json.configs.recommended.rules,
    },
    {
        files: ["**/*.css"],
        plugins: {
            css,
            prettier: prettierPlugin,
        },
        language: "css/css",
        rules: {
            ...css.configs.recommended.rules,
            "prettier/prettier": "error",
            ...prettierConfig.rules,
        },
    },
]);
