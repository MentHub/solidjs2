import { execSync } from 'child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'fs';
import path from 'path';

const REPO_URL = 'https://github.com/MentHub/menthub-api-schema.git';
const branchPrefix = 'octopus-';
const TARGET_DIR = '@schema';
const LAST_BRANCH_FILE = path.join(__dirname, '.backend-branch');

function runGitCommand(command, cwd = process.cwd()) {
  try {
    return execSync(command, {
      cwd,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    }).trim();
  } catch (error) {
    throw new Error(`Git command failed: ${error.message}`);
  }
}

function ensureNotGitRepo(dir) {
  const gitDir = path.resolve(dir, '.git');
  if (existsSync(gitDir)) {
    rmSync(gitDir, { recursive: true, force: true });
  }
}

function getLastBranch() {
  if (existsSync(LAST_BRANCH_FILE)) {
    return readFileSync(LAST_BRANCH_FILE, 'utf8').trim();
  }
  return 'master';
}

function saveLastBranch(branch) {
  writeFileSync(LAST_BRANCH_FILE, branch, 'utf8');
}

const args = process.argv.slice(2);
let branchName = null;

// Look for a flag like --master
for (const arg of args) {
  if (arg.startsWith('--')) {
    branchName = arg.slice(2); // Remove '--' prefix
    break;
  } else {
    branchName = arg; // first non-flag arg
    break;
  }
}

if (!branchName) {
  branchName = getLastBranch();
  if (!branchName) {
    console.error(
      'Error: No branch specified and no previously used branch found. Please specify a branch, e.g., --varun'
    );
    process.exit(1);
  }
  console.log(
    `No branch specified. Using previously used branch: ${branchName}`
  );
}

// If a branch is specified or retrieved
if (existsSync(TARGET_DIR)) {
  console.log(`Removing existing ${TARGET_DIR} directory...`);
  rmSync(TARGET_DIR, { recursive: true, force: true });
}

// Clone the specified or previously used branch
console.log(
  `Cloning branch ${branchName} from ${REPO_URL} into ${TARGET_DIR}...`
);
try {
  runGitCommand(
    `git clone -c core.autocrlf=false --branch ${branchPrefix}${branchName} ${REPO_URL} ${TARGET_DIR}`
  );
  // Remove .git directory to make @schema a regular directory
  ensureNotGitRepo(TARGET_DIR);
  // Save the used branch name
  saveLastBranch(branchName);
  console.log(
    `Successfully cloned branch ${branchName} into ${TARGET_DIR} as a regular directory.`
  );
  process.exit(0);
} catch (error) {
  console.error(
    `Error: Failed to clone branch ${branchName}. Please check if the branch exists and is accessible.`
  );
  console.error(error.message);
  process.exit(1);
}
