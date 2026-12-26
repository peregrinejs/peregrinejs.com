import imhoff from '@imhoff/eslint-config/next.js'
import nextVitals from 'eslint-config-next/core-web-vitals'

const config = [
  ...nextVitals,
  ...imhoff,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      tailwindcss: {
        config: `${import.meta.dirname}/src/styles/globals.css`,
      },
    },
    rules: {
      // Unnecessary with the automatic JSX runtime.
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
    },
  },
  {
    // Typed with JSDoc, which this rule doesn't understand.
    files: ['**/*.mjs'],
    rules: { '@typescript-eslint/explicit-module-boundary-types': 'off' },
  },
]

export default config
