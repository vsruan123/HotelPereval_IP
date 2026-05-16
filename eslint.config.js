import css from "@eslint/css";
import js from "@eslint/js";
import json from "@eslint/json";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettierConfig from "eslint-config-prettier";
import htmlPlugin from "eslint-plugin-html";
import importX from "eslint-plugin-import-x";
import prettierPlugin from "eslint-plugin-prettier";
import unicorn from "eslint-plugin-unicorn";
import { defineConfig } from "eslint/config";
import globals from "globals";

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
            "unicorn/better-regex": "error",
            "unicorn/prevent-abbreviations": "off",
            "unicorn/filename-case": "off",
            "unicorn/no-null": "off",
            "unicorn/no-useless-undefined": "off",
            "unicorn/consistent-function-scoping": "off",
            "import/order": "off",
            "importx/no-unresolved": "off",
            "importx/no-duplicates": "warn",
            "tseslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
            "no-unused-vars": "off",
            "prefer-const": "error",
            "no-var": "error",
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
