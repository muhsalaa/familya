import js from '@eslint/js';
import type { FlatConfig } from '@typescript-eslint/utils/ts-eslint';
import checkFile from 'eslint-plugin-check-file';
import importPlugin from 'eslint-plugin-import';
import jestDom from 'eslint-plugin-jest-dom';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import testingLibrary from 'eslint-plugin-testing-library';
import vitest from 'eslint-plugin-vitest';
import tseslint from 'typescript-eslint';

const eslintConfig = [
  {
    name: 'custom/eslint/recommended',
    files: ['**/*.mjs', '**/*.ts?(x)'],
    rules: {
      ...js.configs.recommended.rules,
      'linebreak-style': ['error', 'unix'],
    },
  },
] as FlatConfig.Config[];

const ignoresConfig = [
  {
    name: 'custom/eslint/ignores',
    // the ignores option needs to be in a separate configuration object
    // replaces the .eslintignore file
    ignores: ['.vscode/', 'public/', 'dist', '**/*.svg', '**/*.css'],
  },
] as FlatConfig.Config[];

const tseslintConfig = tseslint.config({
  name: 'custom/typescript-eslint/recommended',
  files: ['**/*.mjs', '**/*.ts?(x)'],
  extends: [...tseslint.configs.recommended],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error'],
    '@typescript-eslint/explicit-function-return-type': ['off'],
    '@typescript-eslint/explicit-module-boundary-types': ['off'],
    '@typescript-eslint/no-empty-function': ['off'],
    '@typescript-eslint/no-explicit-any': ['off'],
  },
});

const importConfig = [
  {
    name: 'custom/import/recommended',
    files: ['**/*.ts?(x)'],
    plugins: {
      import: importPlugin,
    },
    rules: {
      ...importPlugin.configs.recommended.rules,
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            // disables cross-feature imports:
            // eg. src/features/discussions should not import from src/features/comments, etc.
            {
              target: './src/features/auth',
              from: './src/features',
              except: ['./auth'],
            },
            // enforce unidirectional codebase:

            // e.g. src/app can import from src/features but not the other way around
            {
              target: './src/features',
              from: './src/app',
            },

            // e.g src/features and src/app can import from these shared modules but not the other way around
            {
              target: [
                './src/components',
                './src/hooks',
                './src/lib',
                './src/types',
                './src/utils',
                './src/config',
                './src/assets',
              ],
              from: ['./src/features', './src/app'],
            },
          ],
        },
      ],
      'import/newline-after-import': ['error', { count: 1 }],
      'import/no-cycle': 'error',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'import/default': 'off',
      'import/no-named-as-default-member': 'off',
      'import/no-named-as-default': 'off',
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
  },
] as FlatConfig.Config[];

const reactConfig = [
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        browser: true,
        ...vitest.environments.env.globals,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      react,
      'jsx-a11y': jsxA11y,
      'testing-library': testingLibrary,
      'jest-dom': jestDom,
      vitest,
      prettier,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...jsxA11y.configs.strict.rules,
      ...vitest.configs.recommended.rules,
      'react/prop-types': 'off',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      'react/react-in-jsx-scope': 'off',
      'jsx-a11y/anchor-is-valid': 'off',
      'prettier/prettier': ['error', {}, { usePrettierrc: true }],
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
] as FlatConfig.Config[];

const checkFileConfig = [
  {
    plugins: { 'check-file': checkFile },
    files: ['src/**/*.*'],
    rules: {
      'check-file/folder-naming-convention': [
        'error',
        {
          'src/**/!(__tests__)/': 'KEBAB_CASE',
        },
      ],
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.{ts,tsx}': 'KEBAB_CASE',
        },
      ],
    },
  },
] as FlatConfig.Config[];

export default [
  ...eslintConfig,
  ...ignoresConfig,
  ...tseslintConfig,
  ...importConfig,
  ...reactConfig,
  ...checkFileConfig,
] satisfies FlatConfig.Config[];

// ref:https://chris.lu/web_development/tutorials/next-js-static-first-mdx-starterkit/typescript-eslint-flat-config
