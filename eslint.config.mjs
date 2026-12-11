import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    '.next-e2e/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'node_modules/**',
    'audit-snapshot/**',
    'tools/**',
    'docs/**',
    'public/**',
    'test-results/**',
    'playwright-report/**',
    'reports/**',
  ]),
]);

export default eslintConfig;
