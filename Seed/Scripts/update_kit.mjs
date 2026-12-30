#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const defaultRepo = 'https://github.com/V-Andriy/business-ai-starter-kit.git';
const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });

function git(cwd, ...args) {
  const result = spawnSync('git', args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  });
  if (result.status !== 0) throw new Error('Git could not ' + args[0] + '. Check the connection and cache before retrying.');
  return result.stdout.trim();
}

function refresh(workspace, repo) {
  const root = fs.realpathSync(workspace);
  const kit = path.join(root, '.business-ai-kit');
  const cache = path.join(kit, 'source');
  if (!stat(kit)?.isDirectory() || !stat(path.join(kit, 'source.md'))?.isFile() ||
      !stat(path.join(root, '.git'))?.isDirectory()) {
    throw new Error('Expected a local kit workspace with its own Git history.');
  }
  git(root, 'check-ignore', '-q', '.business-ai-kit/source/Seed/AGENTS.md');
  if (!stat(cache)) {
    git(root, 'clone', '--', repo, cache);
  } else {
    if (!stat(cache).isDirectory() || !stat(path.join(cache, '.git'))?.isDirectory()) {
      throw new Error('Preserved an unrecognized source cache. Follow Update Review for recovery.');
    }
    const origin = git(cache, 'remote', 'get-url', 'origin');
    if (origin !== repo && !(repo === defaultRepo && origin === defaultRepo.slice(0, -4))) {
      throw new Error('Unexpected cache source. Verify the public repository before fetching.');
    }
    if (git(cache, 'status', '--porcelain', '--untracked-files=all', '--ignored=matching')) {
      throw new Error('The cache has local changes. Preserve them before refreshing.');
    }
    // Fetch the source default branch explicitly. Never merge an arbitrary
    // configured upstream, and retain a working cache on a network failure.
    git(cache, 'fetch', '--no-tags', 'origin', 'HEAD');
    git(cache, 'merge-base', '--is-ancestor', 'HEAD', 'FETCH_HEAD');
    git(cache, 'merge', '--ff-only', 'FETCH_HEAD');
  }
  console.log('Public source ready for review. No installed workspace files were updated.');
}

try {
  const { values } = parseArgs({
    args: process.argv.slice(2).filter(arg => arg !== '--'),
    options: {
      workspace: { type: 'string', default: '.' },
      repo: { type: 'string', default: defaultRepo },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) console.log('Usage: node Scripts/update_kit.mjs [--workspace .] [--repo URL]');
  else refresh(values.workspace, values.repo);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
