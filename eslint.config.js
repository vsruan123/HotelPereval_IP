import css from "@eslint/css";
import js from "@eslint/js";
import json from "@eslint/json";
import { defineConfig } from "eslint/config";
import globals from "globals";
import prettierConfig from "eslint-config-prettier";
import htmlPlugin from "eslint-plugin-html";
import importX from "eslint-plugin-import-x";
import prettierPlugin from "eslint-plugin-prettier";
import unicorn from "eslint-plugin-unicorn";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default defineConfig([
    {
        ignores: ["node_modules/", "dist/", "build/", "package-lock.json"],
    },
    {
        files: ["**/*.js", "**/*.ts", "**/*.html"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            parser: tsParser,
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
            "@typescript-eslint": tsPlugin,
        },
        rules: {
            ...js.configs.recommended.rules,
            ...unicorn.configs["recommended"].rules,
            ...tsPlugin.configs.recommended.rules,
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
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
            "prefer-const": "error",
            "no-var": "error",
            "prettier/prettier": "error",
            ...prettierConfig.rules,
        },
        settings: {
            "import/resolver": {
                typescript: true,
                node: true,
            },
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
