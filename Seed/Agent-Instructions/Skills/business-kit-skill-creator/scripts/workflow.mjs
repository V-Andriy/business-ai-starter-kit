#!/usr/bin/env node
// Create or check a simple instruction-only skill. Never overwrite a skill.
// Other skills can use richer metadata. Never read personal skill directories.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });
const simpleHeader = /^---\nname: ([a-z0-9-]+)\ndescription: ([^\n]+)\n---\n/;
// Known system names and reserved folders. Also check the active app's list.
const reserved = new Set([
  'skill-creator', 'skill-installer', 'openai-docs', 'imagegen', 'review-agent', 'create-statusline',
  'synced', 'anthropic-skills', 'ship', 'ship-local', 'steward', 'computer-use',
]);

function requireDirectory(dir) {
  if (!stat(dir)?.isDirectory()) throw new Error('Expected a local directory at ' + path.basename(dir));
}

function readSkill(file) {
  if (!stat(file)?.isFile()) throw new Error('Missing or linked SKILL.md in ' + path.basename(path.dirname(file)));
  return fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
}

function declaredName(text) {
  if (!text.startsWith('---\n')) return;
  const header = text.slice(4).split(/^---[ \t]*$/m, 1)[0];
  return header.match(/^name:[ \t]*["']?([\w-]+)["']?[ \t]*(?:#.*)?$/mi)?.[1]?.toLowerCase();
}

// Codex can discover nested SKILL.md files, even inside bundled assets.
function checkDeclarations(folder, name, skip, body) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) checkDeclarations(file, name, skip, body);
    if (file === skip || !entry.isFile() || entry.name !== 'SKILL.md') continue;
    const text = readSkill(file);
    if (path.basename(folder).toLowerCase() === name || declaredName(text) === name) {
      throw new Error('Another workspace skill already uses that name.');
    }
    // Only compare plain instruction files. Similar jobs still need human judgment.
    if (body && simpleHeader.test(text) && text.replace(simpleHeader, '').trim() === body) {
      throw new Error('These instructions already exist. Check the matching job before creating another.');
    }
  }
}

export function checkName(workspace, name, { existing = false, draft } = {}) {
  if (!name || name.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || reserved.has(name)) {
    throw new Error('Choose a short, descriptive lowercase task name with single internal hyphens.');
  }
  const instructions = path.join(workspace, 'Agent-Instructions');
  const skills = path.join(instructions, 'Skills');
  requireDirectory(instructions);
  requireDirectory(skills);
  const dir = path.join(skills, name);
  if (fs.readdirSync(skills).some(entry => entry.toLowerCase() === name && !(existing && entry === name))) {
    throw new Error('This skill folder is already in use.');
  }
  const body = draft?.replace(simpleHeader, '').trim();
  checkDeclarations(skills, name, existing ? path.join(dir, 'SKILL.md') : undefined, body);
  const host = path.join(workspace, '.claude');
  const commands = path.join(host, 'commands');
  if (stat(host)?.isDirectory() && stat(commands)?.isDirectory() &&
      fs.readdirSync(commands).some(entry => entry.toLowerCase() === name + '.md')) {
    throw new Error('A local Claude command already uses that name.');
  }
  return dir;
}

export function checkInstructions(text, name) {
  const header = text.match(simpleHeader);
  if (!header || header[1] !== name) throw new Error('Use the example header and match the folder name.');
  const description = header[2].trim();
  if (!/^[\p{L}\p{N}]/u.test(description) || /:(?:\s|$)|\s#|[<>]/.test(description) || description.length > 1024) {
    throw new Error('Use a short plain sentence for the description, as in the example.');
  }
  if (!text.slice(header[0].length).trim()) throw new Error('The skill needs instructions.');
  if (/^(?:<{7,}|>{7,}|\|{7,})(?:[ \t]|$)/m.test(text)) {
    throw new Error('Resolve the conflicting instructions and keep unrelated edits before checking again.');
  }
  if (/[\0\r]|![ \t]*`|`{3,}[ \t]*!/.test(text)) {
    throw new Error('Use plain Markdown without executable shell substitutions.');
  }
}

function hostRoots(workspace, skills) {
  return ['.agents', '.claude'].map(host => {
    requireDirectory(path.join(workspace, host));
    const root = path.join(workspace, host, 'skills');
    if (!stat(root)?.isSymbolicLink() || fs.realpathSync(root) !== fs.realpathSync(skills)) {
      throw new Error('Check the ' + host + '/skills link. Preserve any existing contents.');
    }
    return root;
  });
}

function workflow(workspace, action, name) {
  if (action === 'create' && process.stdin.isTTY) throw new Error('Provide the reviewed Markdown on standard input.');
  const draft = action === 'create' ? fs.readFileSync(0, 'utf8').replaceAll('\r\n', '\n') : undefined;
  const dir = checkName(workspace, name, { existing: action === 'check', draft });
  const roots = hostRoots(workspace, path.dirname(dir));
  const file = path.join(dir, 'SKILL.md');
  if (action === 'create') {
    checkInstructions(draft, name);
    // Exclusive creation also protects against a second writer between checks.
    fs.mkdirSync(dir, { mode: 0o700 });
    fs.writeFileSync(file, draft, { flag: 'wx', mode: 0o600 });
  }
  requireDirectory(dir);
  checkInstructions(readSkill(file), name);
  for (const root of roots) {
    if (fs.realpathSync(path.join(root, name, 'SKILL.md')) !== fs.realpathSync(file)) {
      throw new Error('The installed skill paths do not match.');
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try {
    const [action, name, ...extra] = process.argv.slice(2);
    if (!['create', 'check'].includes(action) || !name || extra.length) {
      throw new Error('Usage: workflow.mjs create|check <name>');
    }
    workflow(process.cwd(), action, name);
    console.log('Skill header and both local paths verified. Host selection has not been tested.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
