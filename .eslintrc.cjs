module.exports = {
  root: true,
  env: {
    browser: true,
    es2020: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
    'prettier',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'vite.config.ts'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'react-refresh', 'unused-imports'],
  settings: {
    react: {
      version: 'detect',
    },
  },
  overrides: [
    {
      // Non-null assertions are idiomatic in test files after expect().not.toBeNull() guards
      files: ['src/**/__tests__/**/*.ts', 'src/**/__tests__/**/*.tsx'],
      rules: {
        '@typescript-eslint/no-non-null-assertion': 'off',
      },
    },
  ],
  rules: {
    /* React */
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    'react/prop-types': 'off',

    /* TypeScript — module resolution is validated by tsc, not ESLint */
    '@typescript-eslint/no-unused-vars': [
      'error',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    '@typescript-eslint/no-empty-function': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-non-null-assertion': 'warn',
    // Enforce regular imports/exports — no `import type` or `export type` allowed
    '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'no-type-imports' }],

    /* Imports */
    'unused-imports/no-unused-imports': 'error',

    /* General */
    '@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-debugger': 'error',
    'prefer-const': 'error',
    'no-var': 'error',
    'eqeqeq': ['error', 'always'],
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    /* Style: enforce arrow function expression bodies where possible */
    'arrow-body-style': ['error', 'as-needed'],

    /* Style: ban default exports — always use named exports */
    'no-restricted-syntax': [
      'error',
      {
        selector: 'ExportDefaultDeclaration',
        message: 'Default exports are not allowed. Use named exports instead.',
      },
    ],
  },
};
