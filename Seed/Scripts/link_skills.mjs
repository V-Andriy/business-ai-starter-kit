#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { workspace: { type: 'string', default: '.' } } });
const root = fs.realpathSync(values.workspace);
const instructions = path.join(root, 'Agent-Instructions');
const skills = path.join(instructions, 'Skills');
const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });

function checkHost(name) {
  const dir = path.join(root, name);
  const link = path.join(dir, 'skills');
  const parent = stat(dir);
  if (parent && !parent.isDirectory()) throw new Error('Preserved a linked or non-directory ' + name);
  const existing = stat(link);
  if (existing && (!existing.isSymbolicLink() || !fs.existsSync(link) || fs.realpathSync(link) !== skills)) {
    throw new Error('Preserved the existing ' + name + '/skills. Check its contents before making changes.');
  }
  return { name, dir, link, existing };
}

try {
  if (!stat(instructions)?.isDirectory() || !stat(skills)?.isDirectory()) {
    throw new Error('Expected a local Agent-Instructions/Skills directory.');
  }
  // Inspect both locations before creating either link.
  const hosts = ['.agents', '.claude'].map(checkHost);
  for (const { name, dir, link, existing } of hosts) {
    if (!existing) {
      fs.mkdirSync(dir, { recursive: true });
      const windows = process.platform === 'win32';
      fs.symlinkSync(windows ? skills : path.relative(dir, skills), link, windows ? 'junction' : 'dir');
    }
    if (fs.realpathSync(link) !== skills) throw new Error('Could not verify ' + name + '/skills');
    console.log('Verified ' + name + '/skills -> Agent-Instructions/Skills');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
