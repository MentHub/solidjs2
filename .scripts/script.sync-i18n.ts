import glob from 'fast-glob';
import { readArgs, synci18n } from './synci18n';

const { prod, branch } = readArgs(process.argv);

synci18n({
  PROJECT_ID: 'menthub-kids-solid-app',
  PROJECT_ID_FT: 'menthub-node-api-ft',
  SRC_FILES: await glob(['src/**/*.ts', 'src/**/*.tsx']),
  LANGUAGES: ['en', 'es', 'fr', 'pt'], // DESTRUCTIVE - removing a language will delete translations for that language
  PROD_LANGUAGES: ['en'],
  FT_BRANCH_IF_FRONTEND: branch,
  STRICT: prod,
  LOCALES_DIR: `public/locales`,
  KEY_RETENTION_MS: 90 * 24 * 60 * 60 * 1000, // 90 DAYS
});
