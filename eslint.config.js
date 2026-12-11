import { defineConfig, includeIgnoreFile } from 'eslint/config';

import globals from 'globals';
import js from '@eslint/js';
import path from 'node:path';
import stylistic from '@stylistic/eslint-plugin';
import svelte from 'eslint-plugin-svelte';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { '@stylistic': stylistic },
    rules: {
      /* typescript-eslint strongly recommend that
      you do not use the no-undef lint rule on TypeScript projects. */
      // eslint-disable-next-line @stylistic/max-len
      // see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
      'no-undef': 'off',
      'sort-imports':
        ['error', { ignoreCase: true, allowSeparatedGroups: true }],
      'svelte/no-bind-value-on-checkable-inputs': ['error'],
      'svelte/no-conflicting-module-names': ['error'],
      'svelte/no-nested-style-tag': ['error'],
      'svelte/no-top-level-browser-globals': ['error'],
      'svelte/require-store-callbacks-use-set-param': ['error'],
      'svelte/valid-compile': ['error'],
      'svelte/valid-style-parse': ['error'],
      'svelte/block-lang':
        ['error', { script: ['ts', null], style: ['scss', null] }],
      'svelte/button-has-type': ['error'],
      'svelte/no-add-event-listener': ['error'],
      'svelte/no-at-const-tags': ['error'],
      'svelte/no-ignored-unsubscribe': ['error'],
      'prefer-const': 'off',
      'svelte/prefer-const': ['error'],
      'svelte/prefer-derived-over-derived-by': ['error'],
      'svelte/prefer-destructured-store-props': ['error'],
      'svelte/require-optimized-style-attribute': ['error'],
      'svelte/require-stores-init': ['error'],
      'svelte/consistent-selector-style': ['error'],
      'svelte/derived-has-same-inputs-outputs': ['error'],
      'svelte/first-attribute-linebreak': ['error'],
      'svelte/html-closing-bracket-new-line': ['error'],
      'svelte/html-closing-bracket-spacing': ['error'],
      'svelte/html-quotes': ['error', { prefer: 'double' }],
      'svelte/html-self-closing': ['error'],
      'svelte/indent': ['error'],
      'svelte/max-attributes-per-line':
        // '@stylistic/max-len covers the singleline case
        ['error', { multiline: 1, singleline: 10 }],
      'svelte/mustache-spacing': ['error'],
      'svelte/no-extra-reactive-curlies': ['error'],
      'svelte/no-restricted-html-elements': [
        'error',
        {
          elements: ['fencedframe'],
          message: 'Do not use HTML tags pending removal from browsers'
        },
        {
          elements: [
            'acronym',
            'big',
            'center',
            'dir',
            'font',
            'frame',
            'frameset',
            'marquee',
            'nobr',
            'noembed',
            'noframes',
            'param',
            'plaintext',
            'rb',
            'rtc',
            'strike',
            'tt',
            'xmp'
          ],
          message: 'Do not use deprecated HTML tags'
        },
        {
          elements: ['geolocation'],
          message: 'Do not use experimental HTML tags'
        }
      ],
      'svelte/no-spaces-around-equal-signs-in-attribute': ['error'],
      'svelte/prefer-attribute-interpolation': ['error'],
      'svelte/prefer-class-directive': ['error'],
      'svelte/prefer-style-directive': ['error'],
      'svelte/require-event-prefix': ['error'],
      'svelte/shorthand-attribute': ['error'],
      'svelte/shorthand-directive': ['error'],
      'svelte/sort-attributes': ['error'],
      'svelte/spaced-html-comment': ['error'],
      '@stylistic/arrow-parens': ['error'],
      '@stylistic/arrow-spacing': ['error', { before: true, after: true }],
      '@stylistic/block-spacing': ['error'],
      '@stylistic/brace-style': ['error'],
      '@stylistic/comma-dangle': ['error'],
      '@stylistic/comma-spacing': ['error'],
      '@stylistic/comma-style': ['error'],
      '@stylistic/computed-property-spacing': ['error'],
      '@stylistic/eol-last': ['error'],
      '@stylistic/function-call-spacing': ['error'],
      '@stylistic/generator-star-spacing': ['error'],
      '@stylistic/indent': ['error', 2],
      '@stylistic/indent-binary-ops': ['error', 2],
      '@stylistic/key-spacing': ['error'],
      '@stylistic/keyword-spacing': ['error'],
      '@stylistic/lines-between-class-members': ['error'],
      '@stylistic/list-style': ['error'],
      '@stylistic/max-len': ['error', { tabWidth: 2 }],
      '@stylistic/max-statements-per-line': ['error'],
      '@stylistic/multiline-ternary': ['error'],
      '@stylistic/new-parens': ['error'],
      '@stylistic/newline-per-chained-call': ['error'],
      '@stylistic/no-confusing-arrow': ['error'],
      '@stylistic/no-extra-parens': ['error', 'functions'],
      '@stylistic/no-extra-semi': ['error'],
      '@stylistic/no-floating-decimal': ['error'],
      '@stylistic/no-mixed-operators': ['error'],
      '@stylistic/no-mixed-spaces-and-tabs': ['error'],
      '@stylistic/no-multi-spaces': ['error', { ignoreEOLComments: true }],
      '@stylistic/no-multiple-empty-lines': ['error'],
      '@stylistic/no-tabs': ['error', { allowIndentationTabs: true }],
      '@stylistic/no-trailing-spaces': ['error'],
      '@stylistic/no-whitespace-before-property': ['error'],
      '@stylistic/nonblock-statement-body-position': ['error'],
      '@stylistic/operator-linebreak': ['error', 'before'],
      '@stylistic/padded-blocks': ['error', 'never'],
      '@stylistic/quote-props': ['error', 'as-needed'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/rest-spread-spacing': ['error'],
      '@stylistic/semi': ['error'],
      '@stylistic/semi-spacing': ['error'],
      '@stylistic/semi-style': ['error'],
      '@stylistic/space-before-blocks': ['error'],
      '@stylistic/space-before-function-paren': ['error'],
      '@stylistic/space-in-parens': ['error'],
      '@stylistic/space-infix-ops': ['error'],
      '@stylistic/space-unary-ops': ['error'],
      '@stylistic/spaced-comment': ['error'],
      '@stylistic/switch-colon-spacing': ['error'],
      '@stylistic/template-curly-spacing': ['error'],
      '@stylistic/template-tag-spacing': ['error'],
      '@stylistic/type-annotation-spacing': ['error'],
      '@stylistic/type-generic-spacing': ['error'],
      '@stylistic/type-named-tuple-spacing': ['error'],
      '@stylistic/yield-star-spacing': ['error', 'before']
    }
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser
      }
    },
    rules: {
      '@stylistic/indent': ['off']
    }
  }
);
