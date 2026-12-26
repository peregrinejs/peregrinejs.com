import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    // Resolve @src and @public from the paths in tsconfig.json.
    tsconfigPaths: true,
  },
})
