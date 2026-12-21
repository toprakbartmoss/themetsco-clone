import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'vue/multi-word-component-names': 'off',
    },
  },
  // Atomic Design bağımlılık yönü: yalnızca yukarı doğru
  {
    files: ['components/atoms/**/*.vue'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['**/molecules/**', '**/organisms/**', '**/stores/**', '~/stores/*'] }],
    },
  },
  {
    files: ['components/molecules/**/*.vue'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['**/organisms/**', '**/stores/**', '~/stores/*'] }],
    },
  },
)
