import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.tsx'],
    coverage: {
      include: ['src/app/App.tsx', 'src/{pages,features,shared}/**/*.{ts,tsx}'],
      exclude: ['**/test/**'],
      reporter: ['text'],
    },
  },
})
