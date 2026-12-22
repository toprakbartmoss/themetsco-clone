import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    // kural testleri emulator ister: npm run test:rules
    exclude: ['tests/rules/**', 'node_modules/**']
  }
})
