import { defineConfig } from 'vitest/config'

// Firestore kural testleri ayrı çalışır; emulator gerektirdiği için `npm test` içine girmez
export default defineConfig({
  test: { environment: 'node', include: ['tests/rules/**/*.test.ts'], hookTimeout: 30000 },
})
