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
    files: [
      'apps/api/src/application-error.ts',
      'apps/api/src/audit/audit.service.ts',
      'apps/api/src/classrooms/classrooms.service.ts',
      'apps/api/src/classrooms/class-chat.ts',
      'apps/api/src/document-types/document-types.service.ts',
      'apps/api/src/documents/{documents.service,document-changes}.ts',
      'apps/api/src/exports/export-document.ts',
      'apps/api/src/generation/assessment/*.ts',
      'apps/api/src/generation/{generation-jobs,generation-provider,generation-requests,generation-review,generation-sources,generation.service}.ts',
      'apps/api/src/sources/{class-library,retrieval,source-processor,source-selection,source-storage,source-text,sources.service}.ts',
      'apps/api/src/studio-models.ts',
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
            '**/*.controller',
            '**/*.module',
          ],
        },
      ],
    },
  },
];
