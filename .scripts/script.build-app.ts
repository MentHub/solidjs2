/// <reference types="bun-types" />

import { ZipArchive } from 'archiver';
import { spawn } from 'child_process';
import { createHash } from 'crypto';
import { createReadStream, createWriteStream } from 'fs';
import {
  access,
  copyFile,
  mkdir,
  readFile,
  rename,
  rm,
  writeFile,
} from 'fs/promises';
import path from 'path';
import { stdin, stdout } from 'process';
import { createInterface } from 'readline/promises';

type Platform = 'android' | 'ios';

interface PackageInfo {
  url: string;
  checksum: string;
  time: number;
}

interface VersionInfo {
  build: number;
  'version-label': string;
  'version-build': number;
  packages: Record<Platform, Record<string, Record<string, PackageInfo>>>;
  [key: string]: unknown;
}

const ROOT = process.cwd();
const BUILD_DIR = path.join(ROOT, 'build-app');
const APK_RELEASE_DIR = path.join(ROOT, 'build-apk');
const ZIP_DIR = path.join(ROOT, 'public', '.capgo');
const VERSION_FILE = path.join(ROOT, 'public', '.capgo', 'version.json');
const ANDROID_DIR = path.join(ROOT, 'android');

const rl = createInterface({
  input: stdin,
  output: stdout,
});

function log(message: string) {
  console.log(`\n${message}`);
}

function ask(message: string, defaultValue?: string): Promise<string> {
  const suffix = defaultValue === undefined ? '' : ` [${defaultValue}]`;

  return rl.question(`${message}${suffix}: `).then((answer) => {
    const value = answer.trim();
    return value || defaultValue || '';
  });
}

async function confirm(message: string, defaultValue = true): Promise<boolean> {
  const answer = (
    await ask(`${message} (${defaultValue ? 'Y/n' : 'y/N'})`)
  ).toLowerCase();

  if (!answer) return defaultValue;

  return answer === 'y' || answer === 'yes';
}

async function run(command: string, args: string[], cwd = ROOT): Promise<void> {
  console.log(`\n> ${command} ${args.join(' ')}`);

  const child = spawn(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  const code = await new Promise<number>((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code) => resolve(code ?? 1));
  });

  if (code !== 0) {
    throw new Error(
      `Command failed with exit code ${code}: ${command} ${args.join(' ')}`
    );
  }
}

function validateVersionLabel(label: string): void {
  if (!/^\d+\.\d+(?:\.\d+)?$/.test(label)) {
    throw new Error(`Invalid version label: ${label}`);
  }
}

async function saveVersion(version: VersionInfo): Promise<void> {
  const tempVersionFile = `${VERSION_FILE}.tmp`;

  await writeFile(tempVersionFile, `${JSON.stringify(version, null, 2)}\n`);

  await rename(tempVersionFile, VERSION_FILE);
}

async function createZip(sourceDir: string, zipPath: string): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const output = createWriteStream(zipPath);
    const archive = new ZipArchive({
      zlib: { level: 9 },
    });

    output.once('close', resolve);
    output.once('error', reject);
    archive.once('error', reject);

    archive.pipe(output);

    archive.glob('**/*', {
      cwd: sourceDir,
      dot: true,
      ignore: ['.capgo/**', '.well-known/**', '_headers'],
    });

    void archive.finalize().catch(reject);
  });
}

async function sha256(file: string): Promise<string> {
  const hash = createHash('sha256');

  await new Promise<void>((resolve, reject) => {
    const stream = createReadStream(file);

    stream.on('data', (chunk) => hash.update(chunk));
    stream.once('error', reject);
    stream.once('end', resolve);
  });

  return hash.digest('hex');
}

async function updateNativeVersions(
  version: VersionInfo,
  fullVersion: string
): Promise<void> {
  const pbxproj = path.join(
    ROOT,
    'ios',
    'App',
    'App.xcodeproj',
    'project.pbxproj'
  );

  const gradle = path.join(ANDROID_DIR, 'app', 'build.gradle');

  // Read and validate both files before writing either one.
  let iosContent = await readFile(pbxproj, 'utf8');
  let androidContent = await readFile(gradle, 'utf8');

  // Update all two occurrences of each Xcode setting.
  for (const [key, value] of [
    ['CURRENT_PROJECT_VERSION', String(version.build)],
    ['MARKETING_VERSION', version['version-label']],
  ] as const) {
    const pattern = new RegExp(
      `(^[\\t ]*${key}\\s*=\\s*)[^;]+(;[\\t ]*$)`,
      'gm'
    );

    const matches = [...iosContent.matchAll(pattern)];

    if (matches.length !== 2) {
      throw new Error(
        `Expected 2 occurrences of ${key} in project.pbxproj; found ${matches.length}.`
      );
    }

    iosContent = iosContent.replace(
      pattern,
      (_match, before: string, after: string) => `${before}${value}${after}`
    );
  }

  // Support both Groovy assignment styles.
  for (const [key, value] of [
    ['versionCode', String(version.build)],
    ['versionName', `"${version['version-label']}"`],
  ] as const) {
    const pattern = new RegExp(
      `(^[\\t ]*${key}\\s*(?:=\\s*)?)(?:"[^"]*"|'[^']*'|[^\\s;]+)`,
      'gm'
    );

    const matches = [...androidContent.matchAll(pattern)];

    if (matches.length !== 1) {
      throw new Error(
        `Expected exactly 1 ${key} declaration in build.gradle; found ${matches.length}.`
      );
    }

    androidContent = androidContent.replace(
      pattern,
      (_match, before: string) => `${before}${value}`
    );
  }

  const iosTemp = `${pbxproj}.build-zip-tmp`;
  const androidTemp = `${gradle}.build-zip-tmp`;

  await writeFile(iosTemp, iosContent);
  await writeFile(androidTemp, androidContent);

  try {
    await rename(iosTemp, pbxproj);

    try {
      await rename(androidTemp, gradle);
    } catch (error) {
      // Roll back iOS if Android replacement fails.
      await writeFile(
        pbxproj,
        await readFile(iosTempBackupPath(pbxproj), 'utf8')
      ).catch(() => undefined);

      throw error;
    }
  } catch (error) {
    await rm(iosTemp, { force: true });
    await rm(androidTemp, { force: true });
    throw error;
  }
}

// Validate a version label before applying it to native projects.
function iosTempBackupPath(pbxproj: string): string {
  return `${pbxproj}.build-zip-backup`;
}

async function buildAndroidRelease(version: VersionInfo): Promise<void> {
  const buildApk = await confirm('Build Android APK?', false);
  const buildAab = await confirm('Build Android App Bundle (AAB)?', false);

  if (!buildApk && !buildAab) {
    console.log('No Android release formats selected.');
    return;
  }

  const isWindows = process.platform === 'win32';
  const gradleCommand = isWindows ? 'gradlew.bat' : './gradlew';

  log(`Building assets`);

  await rm(BUILD_DIR, { recursive: true, force: true });

  await run('bun', [
    'x',
    'vite',
    'build',
    '--mode',
    'prod',
    '--config',
    '.config/vite.config.android.ts',
  ]);

  await access(BUILD_DIR);

  await rm(path.join(BUILD_DIR, '.capgo'), { recursive: true, force: true });
  await rm(path.join(BUILD_DIR, '.well-known'), { recursive: true });

  await run('bunx', ['cap', 'sync', 'android'], ROOT);

  await run(gradleCommand, ['clean'], ANDROID_DIR);

  const outputFiles: string[] = [];

  if (buildApk) {
    log('Building Android APK');

    await run(gradleCommand, ['assembleRelease'], ANDROID_DIR);

    const apkFile = path.join(
      ANDROID_DIR,
      'app',
      'build',
      'outputs',
      'apk',
      'release',
      'app-release.apk'
    );

    outputFiles.push(apkFile);
  }

  if (buildAab) {
    log('Building Android App Bundle');

    await run(gradleCommand, ['bundleRelease'], ANDROID_DIR);

    const bundleFile = path.join(
      ANDROID_DIR,
      'app',
      'build',
      'outputs',
      'bundle',
      'release',
      'app-release.aab'
    );

    outputFiles.push(bundleFile);
  }

  if (outputFiles.length === 0) {
    throw new Error('No APK or AAB release files were found.');
  }

  await mkdir(APK_RELEASE_DIR, { recursive: true });

  for (const sourceFile of outputFiles) {
    const ext = sourceFile.split('.').pop();
    const destinationName = `android-${version['version-label']}-build-${version.build}.${ext}`;

    const destination = path.join(APK_RELEASE_DIR, destinationName);

    await copyFile(sourceFile, destination);

    console.log(`Copied: ${sourceFile}`);
    console.log(`      -> ${destination}`);
  }

  log('Android release build completed successfully');
}

async function buildZips(version: VersionInfo): Promise<void> {
  const label = version['version-label'];

  // Only ZIP builds increment version-build.
  version['version-build'] += 1;

  const fullVersion = `${label}.${version['version-build']}`;

  log(`ZIP version: ${fullVersion}`);

  const buildAndroid = await confirm('Build Android ZIP?', true);
  const buildIos = await confirm('Build iOS ZIP?', true);

  if (!buildAndroid && !buildIos) {
    console.log('No platforms selected. Nothing changed.');
    return;
  }

  const platforms: Platform[] = [];

  if (buildAndroid) platforms.push('android');
  if (buildIos) platforms.push('ios');

  const pending: Array<{
    platform: Platform;
    zipPath: string;
    entry: PackageInfo;
  }> = [];

  for (const platform of platforms) {
    const config =
      platform === 'android'
        ? '.config/vite.config.android.ts'
        : '.config/vite.config.ios.ts';

    const zipName = `${platform}-${fullVersion}.zip`;
    const zipPath = path.join(ZIP_DIR, zipName);

    log(`Building ${platform}`);

    await rm(BUILD_DIR, {
      recursive: true,
      force: true,
    });

    await run('bun', [
      'x',
      'vite',
      'build',
      '--mode',
      'prod',
      '--config',
      config,
    ]);

    await access(BUILD_DIR);

    await rm(path.join(BUILD_DIR, '.capgo'), { recursive: true, force: true });
    await rm(path.join(BUILD_DIR, '.well-known'), { recursive: true });

    await rm(zipPath, { force: true });

    await createZip(BUILD_DIR, zipPath);

    const checksum = await sha256(zipPath);

    pending.push({
      platform,
      zipPath,
      entry: {
        url: `/.capgo/${zipName}`,
        checksum,
        time: Date.now(),
      },
    });

    console.log(`Created: ${zipPath}`);
    console.log(`SHA-256: ${checksum}`);
  }

  // Preserve existing package history.
  for (const item of pending) {
    version.packages[item.platform] ??= {};
    version.packages[item.platform][label] ??= {};

    version.packages[item.platform][label][fullVersion] = item.entry;
  }

  // Save only after every selected ZIP build succeeds.
  await saveVersion(version);

  log('ZIP creation completed successfully');

  for (const item of pending) {
    console.log(`${item.platform}: ${item.entry.url}`);
    console.log(`SHA-256: ${item.entry.checksum}`);
  }

  console.log('Native project files were not modified.');
}

async function main(): Promise<void> {
  await access(VERSION_FILE);

  const original = await readFile(VERSION_FILE, 'utf8');
  const version = JSON.parse(original) as VersionInfo;

  if (
    !Number.isInteger(version.build) ||
    !Number.isInteger(version['version-build']) ||
    !version['version-label']
  ) {
    throw new Error('Invalid build, version-build, or version-label.');
  }

  log('Current version');
  console.log(`Build:         ${version.build}`);
  console.log(`Version label: ${version['version-label']}`);
  console.log(`Version build: ${version['version-build']}`);

  const incrementBuild = await confirm('Increment build number?', false);

  if (incrementBuild) {
    const oldLabel = version['version-label'];

    const label = await ask('Version label', oldLabel);

    validateVersionLabel(label);

    version['version-label'] = label;
    version.build += 1;
    version['version-build'] = 0;

    const fullVersion = `${version['version-label']}.${version['version-build']}`;

    log('Updating native project versions');

    console.log(`New build: ${version.build}`);
    console.log(`Version: ${fullVersion}`);

    await updateNativeVersions(version, fullVersion);
    await saveVersion(version);

    log('Build number incremented successfully');

    console.log(`Build: ${version.build}`);
    console.log(`iOS CURRENT_PROJECT_VERSION: ${version.build}`);
    console.log(`iOS MARKETING_VERSION: ${version['version-label']}`);
    console.log(`Android versionCode: ${version.build}`);
    console.log(`Android versionName: ${version['version-label']}`);

    await buildAndroidRelease(version);

    return;
  }

  // No version-label prompt in the ZIP workflow.
  const buildZipsSelected = await confirm('Build ZIP packages?', false);

  if (buildZipsSelected) {
    await buildZips(version);
  }

  const buildAndroidReleaseSelected = await confirm(
    'Build Android APK/AAB release files?',
    false
  );

  if (buildAndroidReleaseSelected) {
    await buildAndroidRelease(version);
  }

  if (!buildZipsSelected && !buildAndroidReleaseSelected) {
    console.log('Nothing selected. No changes made.');
  }
}

try {
  await main();
} catch (error) {
  console.error('\nBuild failed:', error);
  process.exitCode = 1;
} finally {
  rl.close();
}
