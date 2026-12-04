// eslint.config.mjs
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  // Вы можете добавить собственные правила или ignore здесь
  globalIgnores([
    '.next/**',
    'node_modules/**',
    'app/generated/prisma/**',
  ]),
])

export default eslintConfig