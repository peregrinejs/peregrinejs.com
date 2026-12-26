import imhoff from '@imhoff/eslint-config/next.js'
import nextVitals from 'eslint-config-next/core-web-vitals'

// This site doesn't use Tailwind, and the plugin's rules fail without it.
const tailwindOff = Object.fromEntries(
  imhoff
    .flatMap(c => Object.keys(c.rules ?? {}))
    .filter(rule => rule.startsWith('tailwindcss/'))
    .map(rule => [rule, 'off']),
)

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
    rules: {
      ...tailwindOff,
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
