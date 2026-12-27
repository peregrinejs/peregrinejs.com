import next from '@imhoff/eslint-config/next'
import recommended from '@imhoff/eslint-config/recommended'
import tailwind from '@imhoff/eslint-config/tailwind'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  recommended,
  next,
  tailwind,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      tailwindcss: {
        cssConfigPath: `${import.meta.dirname}/src/styles/globals.css`,
      },
    },
    rules: {
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
      // The plugin takes the names of variables in `clsx(className)` for
      // classes. No Tailwind class is in camel case.
      'tailwindcss/no-custom-classname': [
        'error',
        { whitelist: ['^[a-z]+[A-Z][A-Za-z]*$'] },
      ],
      // It replaces pixels with rem, which is not the same size here, because
      // `base.css` changes the root font size.
      'tailwindcss/no-unnecessary-arbitrary-value': 'off',
      // Next.js sets the name of this export.
      'unicorn/consistent-boolean-name': [
        'error',
        { ignore: ['^dynamicParams$'] },
      ],
      // Remove with @imhoff/eslint-config 5.0.1
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      'unicorn/single-line-block-comment-style': 'off',
      // `toSorted()` needs newer browsers than the ES2018 in tsconfig.json.
      'unicorn/no-array-sort': 'off',
    },
  },
  {
    // Next.js needs the named export `useMDXComponents`.
    files: ['src/mdx-components.ts'],
    rules: { 'import/prefer-default-export': 'off' },
  },
  {
    // `next/image` does not optimize SVG files.
    files: ['src/components/LogoIcon.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
  {
    // Typed with JSDoc, which this rule doesn't understand.
    files: ['**/*.mjs'],
    rules: { '@typescript-eslint/explicit-module-boundary-types': 'off' },
  },
])
