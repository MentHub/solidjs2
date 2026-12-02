/// <reference types="bun-types" />

import fs from 'fs';
import path from 'path';

const QR_PATH = 'https://api.logify.id/translation';

type Tbranch = string;
type Tln = string;
type Tsection = string;
type Tkey = string;
type Tfullkey = string;
type Tvalue = string;
type Tepochms = number;
type i18nIndex = {
  meta: i18nMeta;
  keys: Record<Tsection, Record<Tkey, KeyInfo>>;
};
type i18nMeta = {
  id: string;
  languages: Tln[];
  branches: Record<Tbranch, Tepochms>;
};
type KeyInfo = {
  scope: string;
  branches: Tbranch[];
  created_at: Tepochms;
  last_updated: Tepochms;
  tags: string[];
  alias_of?: string;
  translations?: Record<Tln, TranslationEntry>;
  deleted_at?: Tepochms;
};
type TranslationEntry = {
  value: Tvalue;
  note: string;
  updated: Tepochms;
  approved?: Tepochms;
};

type Config = {
  PROJECT_ID: string;
  PROJECT_ID_FT: string;
  FT_BRANCH_IF_FRONTEND?: string;
  LANGUAGES: Tln[];
  PROD_LANGUAGES: Tln[];
  STRICT: boolean;
  SRC_FILES: string[];
  KEY_RETENTION_MS: Tepochms;
  LOCALES_DIR: string;
};

/**
 * --prod
 *
 * --branch=backendBranchName (required in frontend to load translations of ft keys)
 */
export const readArgs = (processArgv: string[]) => {
  let branch = '--';
  let prod = false;
  const LAST_BRANCH_FILE = path.join(__dirname, '.backend-branch');

  processArgv
    .filter((a) => a.startsWith('--'))
    .forEach((a) => {
      const [key, value] = a.toLowerCase().replace(/^--/, '').split('=');
      if (key === 'prod') prod = true;
      if (key === 'branch') branch = value;
    });

  if (branch === '--') {
    if (fs.existsSync(LAST_BRANCH_FILE)) {
      const branchName = fs.readFileSync(LAST_BRANCH_FILE, 'utf8').trim();
      if (branchName) {
        branch = branchName;
        console.log(`Using backend branch ${branch} for ft`);
      }
    }
  } else {
    fs.writeFileSync(LAST_BRANCH_FILE, branch, 'utf8');
  }

  return { prod, branch };
};

/**
 * if FT_BRANCH_IF_FRONTEND is not provided, then will run as backend project and upload schema ft keys
 */
export const synci18n = async (CONFIG: Config) => {
  const now = Date.now();
  let missing = false;

  if (CONFIG.FT_BRANCH_IF_FRONTEND === '--') {
    throw new Error('Failed to get branch for ft keys');
  }

  const store = {
    currentBranch: '' as Tbranch,
    allBranches: [] as Tbranch[],
    i18nindex: {
      meta: {
        id: CONFIG.PROJECT_ID,
        languages: CONFIG.LANGUAGES,
        branches: {},
      },
      keys: {},
    } as i18nIndex,
    i18nindex_ft: {
      meta: {
        id: CONFIG.PROJECT_ID_FT,
        languages: CONFIG.LANGUAGES,
        branches: {},
      },
      keys: {},
    } as i18nIndex,
    keysused: new Set<Tfullkey>(),
    keysused_ft: new Set<Tfullkey>(),
    localedata: {
      b: {} as Record<Tfullkey, Record<Tln, Tvalue>>, // backend -> {"fullkey":{"en":"value","fr":"value"}}
      f: Object.fromEntries(CONFIG.LANGUAGES.map((ln) => [ln, {}])) as Record<
        Tln,
        Record<Tsection, Record<Tkey, Tvalue>>
      >, // frontend -> {"en":{"section":{"key":"value"}}}
    },
  };

  const git = {
    currentBranch: (): Tbranch => {
      const result = Bun.spawnSync([
        'git',
        'rev-parse',
        '--abbrev-ref',
        'HEAD',
      ]);

      if (result.success) {
        return result.stdout.toString().trim();
      } else {
        throw new Error('Failed to get current branch');
      }
    },
    allBranches: (): Tbranch[] => {
      const result = Bun.spawnSync([
        'git',
        'branch',
        '-r',
        '--format=%(refname:short)',
      ]);

      if (result.success) {
        return result.stdout
          .toString()
          .trim()
          .split('\n')
          .map((b) => b.trim().replace(/^origin\//, ''))
          .filter(Boolean); // remove empty lines
      } else {
        throw new Error('Failed to get active branch list');
      }
    },
  };
  const qr = {
    get: async (projectId: string) => {
      const res = await fetch(`${QR_PATH}/${projectId}`);
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      const response = await res.json();
      return response.data;
    },
    put: async (projectId: string, i18nJson: i18nIndex) => {
      const res = await fetch(`${QR_PATH}/${projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(i18nJson),
      });
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      const response = await res.json();
      console.log(
        `${projectId} sync success:`,
        response.data.updated,
        new Date(response.data.updated)
      );
    },
  };
  const scan = {
    validateKey: (key: string) => {
      const validKeyPattern = /^[a-z0-9._]+$/;
      if (!validKeyPattern.test(key)) {
        throw new Error(`Invalid key "${key}". Allowed: a-z 0-9 . _`);
      }
    },
    regex: {
      t: /\Wt\(\s*(['"])([^`'"]+?)\1/g,
      bt: /\Wbt\(\s*(['"])([^`'"]+?)\1/g,
      ft: /\Wft\(\s*(['"])([^`'"]+?)\1/g,
    },
    files: {
      b: (files: string[]) => {
        for (const file of files) {
          const content = fs.readFileSync(path.resolve(file), 'utf8');

          scan.keysInContent(content, store.keysused, scan.regex.bt);
          scan.keysInContent(content, store.keysused_ft, scan.regex.ft);
        }
      },
      f: (files: string[]) => {
        for (const file of files) {
          const content = fs.readFileSync(path.resolve(file), 'utf8');

          scan.keysInContent(content, store.keysused, scan.regex.t);
        }
      },
    },
    keysInContent: (
      content: string,
      keysused: Set<string>,
      pattern: RegExp
    ) => {
      const match = [...content.matchAll(pattern)];
      const keysInUse = [...new Set(match.map((m) => m[2]))];
      for (const k of keysInUse) keysused.add(k);
    },
  };
  const locales = {
    // Push translations for keys in store.keysused to store.locale to generate local locale files
    push: {
      b: (index: i18nIndex, fullkey: Tfullkey) => {
        const translations = i18n.resolveTranslation(index, fullkey);
        if (!translations) {
          missing = true;
          console.log(`no translation found for ${fullkey}`);
          return;
        }

        store.localedata.b[fullkey] = Object.fromEntries(
          Object.entries(translations).map(([lang, obj]) => {
            if (!obj.value && CONFIG.PROD_LANGUAGES.includes(lang)) {
              missing = true;
              console.log(`Missing value [${lang}] {${fullkey}}`);
            }
            return [lang, obj.value];
          })
        );
      },
      f: (index: i18nIndex, fullkey: Tfullkey) => {
        const translations = i18n.resolveTranslation(index, fullkey);
        if (!translations) {
          missing = true;
          console.log(`no translation found for ${fullkey}`);
          return;
        }

        for (const [lang, obj] of Object.entries(translations)) {
          const [section] = i18n.splitfullkey(fullkey);
          if (!store.localedata.f[lang]) {
            store.localedata.f[lang] = {};
          }
          if (!store.localedata.f[lang][section]) {
            store.localedata.f[lang][section] = {};
          }
          if (!obj.value && CONFIG.PROD_LANGUAGES.includes(lang)) {
            missing = true;
            console.log(`Missing value [${lang}] {${fullkey}}`);
          }
          store.localedata.f[lang][section][fullkey] = obj.value;
        }
      },
    },
    // Generate local locale files
    write: {
      // locales/index.json
      b: () => {
        fs.writeFileSync(
          path.join(CONFIG.LOCALES_DIR, `index.json`),
          JSON.stringify(locales.sortKeys(store.localedata.b), null, 2),
          'utf8'
        );
      },
      // locales/{ln}/{section}.json
      f: () => {
        fs.rmSync(CONFIG.LOCALES_DIR, { recursive: true, force: true });

        for (const [ln, sectionKeys] of Object.entries(store.localedata.f)) {
          fs.mkdirSync(path.join(CONFIG.LOCALES_DIR, ln), { recursive: true });

          for (const [section, keys] of Object.entries(sectionKeys)) {
            fs.writeFileSync(
              path.join(CONFIG.LOCALES_DIR, ln, `${section}.json`),
              JSON.stringify(locales.sortKeys(keys), null, 2),
              'utf8'
            );
          }
        }
      },
    },
    sortKeys: (obj: Record<string, any>): Record<string, any> => {
      return Object.fromEntries(
        Object.entries(obj).sort(([a], [b]) => a.localeCompare(b))
      );
    },
  };
  const i18nindex = {
    // Read translations from qr into store.i18nindex
    read: {
      b: async () => {
        await i18nindex.getCleaned(store.i18nindex, CONFIG.PROJECT_ID);
        await i18nindex.getCleaned(store.i18nindex_ft, CONFIG.PROJECT_ID_FT);
      },
      f: async () => {
        await i18nindex.getCleaned(store.i18nindex, CONFIG.PROJECT_ID);

        store.i18nindex_ft = await qr.get(CONFIG.PROJECT_ID_FT);

        // ft keys from backend's target branch are marked as used
        if (CONFIG.FT_BRANCH_IF_FRONTEND) {
          i18nindex.markFtKeysUsed(
            store.i18nindex_ft,
            store.keysused_ft,
            CONFIG.FT_BRANCH_IF_FRONTEND
          );
        }
      },
    },
    markFtKeysUsed: (
      index: i18nIndex,
      keysUsedSet: Set<string>,
      branch: string
    ) => {
      for (const [section, keys] of Object.entries(index.keys)) {
        for (const [key, translations] of Object.entries(keys)) {
          if (translations.branches.includes(branch)) {
            keysUsedSet.add(`${section}.${key}`);
          }
        }
      }
    },
    // Write translations to qr
    write: {
      b: async () => {
        await qr.put(CONFIG.PROJECT_ID, store.i18nindex);
        await qr.put(CONFIG.PROJECT_ID_FT, store.i18nindex_ft);
      },
      f: async () => {
        await qr.put(CONFIG.PROJECT_ID, store.i18nindex);
      },
    },
    // Read translations from qr into store.i18nindex, cleanup deleted keys/branches
    getCleaned: async (index: i18nIndex, projectId: string) => {
      Object.assign(index, await qr.get(projectId));

      i18nindex.cleanupOldBranches(index);
      index.meta.languages = CONFIG.LANGUAGES;
      index.meta.branches[store.currentBranch] = now;
    },
    cleanupOldBranches: (i18nJson: i18nIndex) => {
      const activeBranchesButCurrent: Tbranch[] = store.allBranches.filter(
        (b) => b !== store.currentBranch
      );

      // Remove old branches from meta
      for (const branchName of Object.keys(i18nJson.meta.branches)) {
        if (!activeBranchesButCurrent.includes(branchName)) {
          delete i18nJson.meta.branches[branchName];
        }
      }

      // Remove old or expired keys that no longer exist in active branches
      // Clean up translations for languages not in CONFIG.LANGUAGES
      // Mark keys deleted if past retention period
      for (const [section, keys] of Object.entries(i18nJson.keys)) {
        for (const [key, translationObj] of Object.entries(keys)) {
          translationObj.branches = translationObj.branches.filter((b) =>
            activeBranchesButCurrent.includes(b)
          );

          if (translationObj.translations) {
            for (const ln of Object.keys(translationObj.translations)) {
              if (!CONFIG.LANGUAGES.includes(ln))
                delete translationObj.translations[ln];
            }
          }

          if (!translationObj.branches.length) {
            if (!translationObj.deleted_at) {
              translationObj.deleted_at = now;
            } else if (
              now - translationObj.deleted_at >
              CONFIG.KEY_RETENTION_MS
            ) {
              delete keys[key]; //### un alias_of everywhere
            } else {
              //### delete keys[key]; // if all translations are empty strings, un alias_of everywhere
            }
          }
        }

        if (Object.keys(keys).length === 0) {
          delete i18nJson.keys[section];
        }
      }
    },
  };
  const i18n = {
    splitfullkey: (key: Tfullkey): [Tsection, Tkey] => {
      const parts = key.split('.');
      return [parts.shift()!, parts.join('.')];
    },
    // Get translations for a fullkey; resolve aliases recursively if needed
    resolveTranslation: (
      index: i18nIndex,
      fullkey: Tfullkey,
      depth = 0
    ): Record<string, TranslationEntry> | undefined => {
      if (depth > 10) {
        console.log(`recursion depth limit reached ${fullkey}`);
        return;
      }

      const [section, key] = i18n.splitfullkey(fullkey);
      const keyData = index.keys[section]?.[key];

      if (!keyData) return;

      if (keyData.translations) return keyData.translations;

      if (keyData.alias_of)
        return i18n.resolveTranslation(index, keyData.alias_of, depth + 1);
    },
    // Generate default translations object for all languages
    setTranslations: (translations?: Record<string, any>) => {
      return Object.fromEntries(
        CONFIG.LANGUAGES.map((lang) => [
          lang,
          translations?.[lang] ?? {
            value: '',
            note: '',
            updated: now,
          },
        ])
      );
    },
    // Set key in index; initialize if missing, update branch info
    setIndexKey: (index: i18nIndex, fullkey: Tfullkey) => {
      const [section, key] = i18n.splitfullkey(fullkey);
      const sectionKeys = (index.keys[section] = index.keys[section] || {});

      const existing = sectionKeys[key];

      if (!existing) {
        scan.validateKey(fullkey);
        sectionKeys[key] = {
          scope: '',
          branches: [store.currentBranch],
          created_at: now,
          last_updated: now,
          tags: [],
          translations: i18n.setTranslations(),
        };
        console.log(`🆕 Added new key: ${fullkey}`);
      } else {
        existing.branches.push(store.currentBranch);
        if (existing.translations) {
          existing.translations = i18n.setTranslations(existing.translations);
        }
        delete existing.deleted_at;
      }
    },
  };
  const sync = {
    b: async () => {
      await i18nindex.read.b();
      scan.files.b(CONFIG.SRC_FILES);

      for (const fullkey of store.keysused) {
        i18n.setIndexKey(store.i18nindex, fullkey);
        locales.push.b(store.i18nindex, fullkey);
      }
      for (const fullkey of store.keysused_ft) {
        i18n.setIndexKey(store.i18nindex_ft, fullkey);
      }

      locales.write.b();
      await i18nindex.write.b();
    },
    f: async () => {
      await i18nindex.read.f();
      scan.files.f(CONFIG.SRC_FILES);

      for (const fullkey of store.keysused) {
        if (store.keysused_ft.has(fullkey)) {
          console.log(`❌  ${fullkey}: exists in ft and overwrites t key`);
        }
        i18n.setIndexKey(store.i18nindex, fullkey);
        locales.push.f(store.i18nindex, fullkey);
      }
      for (const fullkey of store.keysused_ft) {
        locales.push.f(store.i18nindex_ft, fullkey);
      }

      locales.write.f();
      await i18nindex.write.f();
    },
  };

  store.currentBranch = git.currentBranch();
  store.allBranches = git.allBranches();

  if (CONFIG.FT_BRANCH_IF_FRONTEND) {
    await sync.f();
  } else {
    await sync.b();
  }

  if (missing && CONFIG.STRICT) throw new Error('Keys missing values');
};
