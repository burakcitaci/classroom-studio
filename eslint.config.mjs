import parser from '@typescript-eslint/parser';

export default [
  { ignores: ['dist/**', 'graphify-out/**', 'test-results/**', 'playwright-report/**'] },
  {
    files: ['apps/**/*.ts', 'libs/**/*.ts'],
    languageOptions: { parser },
    rules: {
      'no-debugger': 'error',
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-unreachable': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
    },
  },
  {
    files: ['apps/api/src/**/*.ts'],
    ignores: [
      'apps/api/src/{main,parent-process}.ts',
      'apps/api/src/{config,http,persistence,providers,telemetry}/**',
      'apps/api/src/**/*.{controller,module}.ts',
      'apps/api/src/**/*-worker.ts',
      'apps/api/src/**/postgres-*.ts',
      'apps/api/src/generation/generation-telemetry.ts',
      'apps/api/src/sources/{extract-text,local-source-files}.ts',
      'apps/api/src/exports/assessment-export.ts',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: ['pg', 'express', 'node:fs', 'node:fs/promises', 'node:child_process'],
          patterns: [
            '@nestjs/*',
            '@opentelemetry/*',
            '**/config/**',
            '**/persistence/**',
            '**/providers/**',
            '**/http/**',
            '**/postgres-*',
            '**/local-source-files',
            '**/*-worker',
            '**/*-telemetry',
            '**/telemetry/**',
            '**/extract-text',
            '**/assessment-export',
            '**/*.controller',
            '**/*.module',
          ],
        },
      ],
    },
  },
];
