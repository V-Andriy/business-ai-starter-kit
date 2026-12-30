#!/usr/bin/env node
// Run from the destination, using a reviewed public checkout. No existing
// workspace file is a copy target, even on a second run.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { checkName } from '../Seed/Agent-Instructions/Skills/business-kit-skill-creator/scripts/workflow.mjs';

const source = fileURLToPath(new URL('../', import.meta.url));
const workspace = fs.realpathSync(process.cwd());
const creator = 'business-kit-skill-creator';
const relativeCreator = 'Agent-Instructions/Skills/' + creator;
const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });
const git = (...args) => execFileSync('git', args, { cwd: source, encoding: 'utf8' });

function trackedFiles(folder) {
  const prefix = 'Seed/' + (folder ? folder + '/' : '');
  // Never copy ignored local files, links or changes from a working checkout.
  const files = git('ls-tree', '-rz', '--name-only', 'HEAD', '--', prefix).split('\0').filter(Boolean);
  if (!files.length || git('diff', '--name-only', 'HEAD', '--', prefix)) {
    throw new Error('Use a clean public source checkout.');
  }
  return files.map(file => {
    const origin = path.join(source, file);
    if (!file.startsWith(prefix) || !stat(origin)?.isFile() || fs.realpathSync(origin) !== origin) {
      throw new Error('Unexpected source entry. Review the checkout.');
    }
    return { origin, relative: file.slice(prefix.length) };
  });
}

function checkWorkspace() {
  if (!stat('AGENTS.md')?.isFile() || !stat('.business-ai-kit')?.isDirectory() ||
      !stat('.business-ai-kit/source.md')?.isFile() || !stat('Agent-Instructions')?.isDirectory() ||
      !stat('Agent-Instructions/Skills')?.isDirectory()) {
    throw new Error('Cannot verify this workspace. Inspect it without copying files.');
  }
  if (stat(relativeCreator)) {
    console.log('Creator path already occupied. Compare the existing version. No files changed.');
    return false;
  }
  checkName(workspace, creator);
  return true;
}

function prepare() {
  const [mode, option, ...extra] = process.argv.slice(2);
  if (!['install', 'add-creator'].includes(mode) || (option && option !== '--apply') || extra.length) {
    throw new Error('Usage from the target folder: node <source>/scripts/prepare-workspace.mjs install|add-creator [--apply]');
  }
  const fresh = mode === 'install';
  if (fresh) {
    if (fs.readdirSync(workspace).length) throw new Error('The destination must be empty, including hidden files.');
    const parent = spawnSync('git', ['rev-parse', '--git-dir'], { cwd: workspace });
    if (parent.status === 0) throw new Error('Choose an empty folder outside any other repository.');
  } else if (!checkWorkspace()) return;

  const files = trackedFiles(fresh ? '' : relativeCreator);
  const dest = fresh ? workspace : path.join(workspace, relativeCreator);
  console.log(fresh ? 'New workspace from Seed, including hidden files.' : 'Only add the local Skill Creator. Review shared instructions separately.');
  if (!option) return console.log('Preview only. No files changed.');

  if (!fresh) fs.mkdirSync(dest);
  for (const { origin, relative } of files) {
    const target = path.join(dest, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(origin, target, fs.constants.COPYFILE_EXCL);
  }
  console.log('Copied ' + files.length + ' files. Verify the installed workspace.');
}

try {
  prepare();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
