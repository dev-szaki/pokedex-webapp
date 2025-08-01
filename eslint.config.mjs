// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    rules: {
      'comma-dangle': ['error', 'never'],
      'quotes': ['error', 'single'],
      'indent': ['error', 2],
      
      // TypeScript 厳格ルール
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-assertions': 'error'
    }
  }
)
