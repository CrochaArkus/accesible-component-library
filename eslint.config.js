// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

module.exports = tseslint.config(
    {
        // ── Ignore generated and story description strings ─────────────
        ignores: ['dist/**', 'node_modules/**'],
    },
    {
        // ── TypeScript + Angular source files ─────────────────────────
        files: ['**/*.ts'],
        extends: [
            eslint.configs.recommended,
            ...tseslint.configs.recommended,
            ...angular.configs.tsRecommended,
        ],
        processor: angular.processInlineTemplates,
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: __dirname,
            },
        },
        rules: {
            // Angular naming conventions
            '@angular-eslint/directive-selector': [
                'error',
                { type: 'attribute', prefix: 'ui', style: 'camelCase' },
            ],
            '@angular-eslint/component-selector': [
                'error',
                { type: 'element', prefix: ['ui', 'app', 'lib'], style: 'kebab-case' },
            ],
            '@typescript-eslint/no-explicit-any': 'warn',
            // Ignore intentionally unused params prefixed with _
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
            // Constructor injection is still widely used in this codebase
            '@angular-eslint/prefer-inject': 'off',
        },
    },
    {
        // ── Angular HTML templates ─────────────────────────────────────
        files: ['**/*.html'],
        extends: [
            ...angular.configs.templateRecommended,
        ],
        rules: {
            // Accessibility rules (angular-eslint template a11y checks)
            '@angular-eslint/template/alt-text': 'error',
            '@angular-eslint/template/elements-content': 'error',
            '@angular-eslint/template/label-has-associated-control': 'error',
            '@angular-eslint/template/table-scope': 'error',
            '@angular-eslint/template/valid-aria': 'error',
            '@angular-eslint/template/no-positive-tabindex': 'error',
            '@angular-eslint/template/interactive-supports-focus': 'error',
            '@angular-eslint/template/click-events-have-key-events': 'error',
            '@angular-eslint/template/mouse-events-have-key-events': 'error',
            '@angular-eslint/template/role-has-required-aria': 'error',
        },
    },
);
