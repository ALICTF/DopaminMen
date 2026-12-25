import { defineConfig, globalIgnores } from 'eslint/config';
import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const only = (files, patterns) => ({
  files,
  rules: { 'no-restricted-imports': ['error', { patterns }] },
});

// جهت وابستگی: app → features → components → lib/config → packages
export default defineConfig([
  ...next,
  ...typescript,
  { settings: { next: { rootDir: 'apps/site' }, react: { version: '19' } } },
  only(
    ['apps/site/src/{components,lib,config}/**'],
    [
      {
        group: ['@/features/*', '@/app/*'],
        message: 'لایه‌ی پایه نباید به features یا app وابسته شود.',
      },
    ],
  ),
  only(
    ['apps/site/src/features/**'],
    [{ group: ['@/app/*'], message: 'features نباید به app وابسته شود.' }],
  ),
  only(
    ['packages/**'],
    [{ group: ['@/*', '@dopamine/site*'], message: 'بسته‌ی مشترک نباید به یک برنامه وابسته شود.' }],
  ),
  globalIgnores([
    '**/.next/**',
    '**/next-env.d.ts',
    'design-samples/**',
    '.claude/**',
    '**/playwright-report/**',
  ]),
]);
