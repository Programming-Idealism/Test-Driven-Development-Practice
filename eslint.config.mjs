// import js from '@eslint/js';
// import globals from 'globals';
// import { defineConfig } from 'eslint/config';

// export default defineConfig([
//   {
//     files: ['**/*.{js,mjs,cjs}'],
//     plugins: { js },
//     extends: ['js/recommended'],
//     languageOptions: { globals: globals.browser },
//   },
// ]);

import globals from 'globals';
import js from '@eslint/js';

export default [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      ...js.configs.recommended.rules, // optional but good
    },
  },
  {
    files: ['**/*.test.js'],
    languageOptions: {
      globals: {
        ...globals.jest, // 👈 this makes test(), expect(), describe() valid
      },
    },
  },
];
