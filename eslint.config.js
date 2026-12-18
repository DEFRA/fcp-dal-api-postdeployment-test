import js from '@eslint/js'
import neostandard from 'neostandard'
import prettierConfig from 'eslint-config-prettier'
import prettierPlugin from 'eslint-plugin-prettier'
import globals from 'globals'

export default [
  {
    // eslint 8 skipped dotfiles and only linted .js files by default
    ignores: [
      'allure-results/',
      'allure-report/',
      'docker/',
      '**/.*',
      '**/*.mjs',
      '**/*.cjs'
    ]
  },
  ...neostandard({ noStyle: true }),
  prettierConfig,
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.es2022,
        ...globals.node,
        ...globals.jest,
        before: true,
        after: true
      }
    },
    plugins: { prettier: prettierPlugin },
    rules: {
      'prettier/prettier': 'error',
      'no-console': 'error'
    }
  }
]
