import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'
import eslintConfigPrettier from 'eslint-config-prettier/flat'

export default defineConfig(
  globalIgnores(['dist/', 'dist-demo/']),
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended],
  },
  eslintConfigPrettier
)
