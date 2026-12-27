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
  },
])
