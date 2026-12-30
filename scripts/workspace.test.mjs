import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { pack, portableFiles } from './pack-skills.mjs';

const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'kit-owner-')));
const source = path.join(temp, 'Public checkout');
const prepare = path.join(source, 'scripts', 'prepare-workspace.mjs');
const skills = 'Agent-Instructions/Skills';
const creator = 'business-kit-skill-creator';
const workflow = skills + '/' + creator + '/scripts/workflow.mjs';
const cache = '.business-ai-kit/source';
const env = {
  PATH: process.env.PATH, HOME: temp, USERPROFILE: temp, SystemRoot: process.env.SystemRoot,
  GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: os.devNull, GIT_TERMINAL_PROMPT: '0',
  GIT_AUTHOR_NAME: 'Fixture', GIT_AUTHOR_EMAIL: 'owner@example.test',
  GIT_COMMITTER_NAME: 'Fixture', GIT_COMMITTER_EMAIL: 'owner@example.test',
};

function run(cwd, cmd, args, status = 0, input) {
  const result = spawnSync(cmd, args, { cwd, env, input, encoding: 'utf8' });
  assert.equal(result.status, status, result.error?.message || result.stderr + result.stdout);
  return result.stderr + result.stdout;
}
const git = (root, ...args) => run(root, 'git', args);
const node = (root, ...args) => run(root, process.execPath, args);
const blocked = (root, ...args) => run(root, process.execPath, args, 1);
const check = (root, name) => node(root, workflow, 'check', name);
const create = (root, name, text, status = 0) => run(root, process.execPath, [workflow, 'create', name], status, text);
const read = (root, file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (root, file) => fs.existsSync(path.join(root, file));

function write(root, file, contents) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}

function fresh() {
  const root = fs.mkdtempSync(path.join(temp, 'Bakery workspace '));
  node(root, prepare, 'install', '--apply');
  node(root, 'Scripts/install_git_hooks.mjs');
  node(root, 'Scripts/link_skills.mjs');
  return root;
}

function save(root) {
  git(root, 'add', '.');
  assert.match(git(root, 'commit', '-qm', 'Fixture checkpoint'), /Secret scan passed/);
}

before(() => {
  fs.mkdirSync(path.dirname(prepare), { recursive: true });
  fs.copyFileSync('scripts/prepare-workspace.mjs', prepare);
  fs.cpSync('Seed', path.join(source, 'Seed'), { recursive: true });
  node(source, 'Seed/Scripts/install_git_hooks.mjs');
  save(source);
  write(source, 'Seed/.env', 'ignored fixture only');
});
after(() => fs.rmSync(temp, { recursive: true, force: true }));

test('the latest changelog entry matches the source version', () => {
  const version = read('.', 'VERSION').trim();
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(read('.', 'package.json')).version, version);
  const sections = read('.', 'CHANGELOG.md').split(/^## /m).slice(1);
  const titles = sections.map(section => section.split(/\r?\n/, 1)[0]);
  assert.equal(titles[0], 'Unreleased');
  assert.equal(titles[1].split(' - ')[0], version);
  assert.equal(new Set(titles.map(title => title.split(' - ')[0])).size, titles.length);
  assert.ok(sections[1].slice(titles[1].length).trim(), 'Include the changes in the numbered entry.');
});

test('ordinary chat and both upload formats contain only the selected public instructions', t => {
  const { starter, skills } = portableFiles();
  assert.ok(starter.length < 900 && !/https?:|pnpm|\.md\b/.test(starter));
  assert.equal(new Set(skills.map(job => job.name)).size, 8);
  for (const { markdown, note } of skills) {
    assert.ok(note.startsWith('# ') && !note.includes('description:'));
    assert.ok(note.includes(markdown.match(/^description: (.+)$/m)[1]));
  }
  if (['zip', 'unzip'].some(cmd => spawnSync(cmd, ['-v']).status !== 0)) {
    return t.skip('Archive verification requires zip and unzip');
  }
  const output = path.join(temp, 'Starter skills');
  pack(output);
  assert.equal(read(output, 'Start here.txt'), starter);
  for (const { name, markdown, note } of skills) {
    assert.equal(read(output, 'Chat/' + name + '.txt'), note);
    for (const app of ['Microsoft Copilot', 'Claude']) {
      const zip = app + '/' + name + '.zip';
      const entry = app === 'Claude' ? name + '/SKILL.md' : 'SKILL.md';
      assert.equal(run(output, 'unzip', ['-Z1', zip]).trim(), entry);
      assert.equal(run(output, 'unzip', ['-p', zip, entry]), markdown);
    }
  }
});

test('preview, refuse hidden contents and reject an unrelated folder even for add-creator', () => {
  const root = fs.mkdtempSync(path.join(temp, 'empty '));
  node(root, prepare, 'install');
  assert.deepEqual(fs.readdirSync(root), []);
  write(root, '.notes', 'Keep me');
  assert.match(blocked(root, prepare, 'install', '--apply'), /empty/);
  assert.match(blocked(root, prepare, 'add-creator', '--apply'), /Cannot verify/);
  assert.deepEqual(fs.readdirSync(root), ['.notes']);
  assert.equal(read(root, '.notes'), 'Keep me');
  git(root, 'init', '-q');
  const nested = fs.mkdtempSync(path.join(root, 'empty subfolder '));
  assert.match(blocked(nested, prepare, 'install', '--apply'), /outside/);
  assert.deepEqual(fs.readdirSync(nested), []);
});

test('fresh install, both host paths, one entry per skill and a working staged hook', () => {
  const root = fresh();
  assert.equal(JSON.parse(read(root, 'package.json')).version, read('.', 'VERSION').trim());
  assert.equal(git(root, 'branch', '--show-current').trim(), 'main');
  assert.match(read(root, 'CLAUDE.md'), /^@AGENTS\.md$/m);
  assert.match(read(root, 'AGENTS.md'), /business-kit-skill-creator\/SKILL\.md/);
  assert.ok(exists(root, '.env.example') && !exists(root, '.env') && !exists(root, 'Seed'));
  for (const ignored of ['.env', cache + '/file', '.business-ai-kit/backups/file']) {
    git(root, 'check-ignore', '-q', ignored);
  }
  node(root, 'Scripts/link_skills.mjs');
  check(root, creator);
  for (const host of ['.agents', '.claude']) {
    const linked = host + '/skills/' + creator + '/scripts/workflow.mjs';
    assert.match(node(root, linked, 'check', creator), /both local paths verified/);
  }
  const names = new Set();
  for (const file of fs.readdirSync(path.join(root, skills), { recursive: true })) {
    if (path.basename(file) !== 'SKILL.md') continue;
    assert.equal(file.split(path.sep).length, 2, 'Nested skills also appear in Codex');
    const name = read(root, path.join(skills, file)).match(/^name: (.+)$/m)[1];
    assert.ok(!names.has(name));
    names.add(name);
  }
  assert.ok(names.has(creator) && !names.has('skill-creator') && !names.has('business-ai-workspace'));
  save(root);
  assert.match(blocked(root, prepare, 'install', '--apply'), /empty/);
  assert.equal(git(root, 'status', '--porcelain'), '');
});

test('a separate checkout adds the creator without using the old updater or changing the cache', () => {
  const root = fresh();
  fs.rmSync(path.join(root, skills, creator), { recursive: true });
  fs.unlinkSync(path.join(root, 'Agent-Instructions/Setup-Plan.md'));
  const keep = {
    'Scripts/update_kit.mjs': 'throw new Error("Do not use the old updater");',
    [cache + '/VERSION']: '0.1.0',
    'AGENTS.md': '# Bakery rules\nKeep order references internal.\n',
    'Agent-Instructions/Agent-State.md': 'Setup complete. Manual review only.',
    'Agent-Instructions/Inbox.md': 'Review the Easter order.',
    'Agent-Instructions/Business-Dossier.md': 'Pickup at the side door.',
    [skills + '/Business-Writing/SKILL.md']: 'Use the bakery sign-off.',
    [skills + '/price-bread/SKILL.md']: '---\nname: price-bread\n---\nKeep quantity breaks.',
    'Spring orders/brief.md': 'Pending owner review.',
    '.env': 'local fixture only',
  };
  for (const [file, content] of Object.entries(keep)) write(root, file, content);
  save(root);
  write(root, 'Spring orders/draft.md', 'Unsaved draft');
  const status = git(root, 'status', '--porcelain');
  const add = [prepare, 'add-creator'];
  node(root, ...add);
  assert.equal(git(root, 'status', '--porcelain'), status);
  assert.ok(!exists(root, workflow));
  node(root, ...add, '--apply');
  check(root, creator);
  const file = skills + '/' + creator + '/SKILL.md';
  write(root, file, read(root, file) + '\nLocal rule.\n');
  assert.match(node(root, ...add, '--apply'), /occupied/);
  assert.match(read(root, file), /Local rule/);
  for (const [name, content] of Object.entries(keep)) assert.equal(read(root, name), content);
  assert.equal(read(root, 'Spring orders/draft.md'), 'Unsaved draft');
  assert.ok(!exists(root, 'Agent-Instructions/Setup-Plan.md'));
});

test('save the worked example, reuse from both paths, refine in place and restore only that change', () => {
  const root = fresh();
  const example = read(root, skills + '/' + creator + '/references/pickup-replies.md');
  const original = example.split('```markdown\n')[1].split('```')[0];
  const name = 'draft-pickup-replies';
  const file = skills + '/' + name + '/SKILL.md';
  create(root, name, original);
  check(root, name);
  save(root);
  assert.match(create(root, name, 'Replacement', 1), /already in use/);
  assert.equal(read(root, file), original);
  const revised = original + '\nInclude the quantity when known.\n';
  write(root, file, revised);
  check(root, name);
  write(root, 'Order notes.md', 'Do not change this order.');
  for (const host of ['.agents', '.claude']) assert.equal(read(root, host + '/skills/' + name + '/SKILL.md'), revised);
  const later = '\nKeep the bakery sign-off.\n';
  write(root, file, revised + later);
  save(root);
  const conflict = original + '<<<<<<< ours\nInclude the quantity.\n' + later + '=======\n>>>>>>> theirs\n';
  write(root, file, conflict);
  assert.match(blocked(root, workflow, 'check', name), /conflicting instructions/);
  assert.equal(read(root, file), conflict);
  // The agent resolves overlapping changes, not the checker.
  write(root, file, git(root, 'show', 'HEAD~1:' + file) + later);
  check(root, name);
  for (const host of ['.agents', '.claude']) assert.equal(read(root, host + '/skills/' + name + '/SKILL.md'), original + later);
  assert.equal(read(root, 'Order notes.md'), 'Do not change this order.');
  fs.renameSync(path.join(root, skills, name), path.join(root, 'Retired pickup replies'));
  fs.renameSync(path.join(root, 'Retired pickup replies/SKILL.md'), path.join(root, 'Retired pickup replies/previous.md'));
  for (const host of ['.agents', '.claude']) assert.ok(!exists(root, host + '/skills/' + name));
});

test('a new name for identical instructions creates no duplicate or extra history', () => {
  const root = fresh();
  const first = 'compare-supplier-quotes';
  const file = skills + '/' + first + '/SKILL.md';
  const original = read(root, file);
  const second = 'price-the-next-order';
  const renamed = original.replace(first, second).replace(/^description: .+$/m, 'description: Compare delivered costs.');
  save(root);
  const head = git(root, 'rev-parse', 'HEAD');
  assert.match(create(root, second, renamed.replaceAll('\n', '\r\n'), 1), /instructions already exist/);
  assert.ok(!exists(root, skills + '/' + second));
  assert.equal(git(root, 'status', '--porcelain'), '');
  assert.equal(git(root, 'rev-parse', 'HEAD'), head);
  assert.equal(read(root, file), original);
  // A genuinely different task can refer to the same source material.
  const distinct = '---\nname: extract-delivery-dates\ndescription: List promised delivery dates by supplier.\n---\n' +
    'Read the current offers. Separate guaranteed dates from estimates. Flag missing dates. Do not order.';
  create(root, 'extract-delivery-dates', distinct);
  check(root, 'extract-delivery-dates');
});

test('a failed cache fetch and a changed origin preserve the last good checkout', () => {
  const root = fresh();
  const remote = path.join(temp, 'temporary source');
  git(temp, 'clone', '-q', source, remote);
  node(remote, 'Seed/Scripts/install_git_hooks.mjs');
  const update = ['Scripts/update_kit.mjs', '--repo', remote];
  node(root, ...update);
  const previous = read(root, cache + '/Seed/AGENTS.md');
  write(remote, 'Seed/AGENTS.md', previous + '\nNew public revision.\n');
  save(remote);
  node(root, ...update);
  assert.equal(read(root, 'AGENTS.md'), previous);
  assert.match(read(root, cache + '/Seed/AGENTS.md'), /New public revision/);
  const revision = git(path.join(root, cache), 'rev-parse', 'HEAD');
  write(root, cache + '/local.txt', 'Unexpected local work');
  assert.match(blocked(root, ...update), /local changes/);
  assert.equal(read(root, cache + '/local.txt'), 'Unexpected local work');
  fs.unlinkSync(path.join(root, cache, 'local.txt'));
  fs.renameSync(remote, remote + ' unavailable');
  assert.match(blocked(root, ...update), /fetch/);
  assert.match(blocked(root, 'Scripts/update_kit.mjs', '--repo', source), /Unexpected cache source/);
  assert.equal(git(path.join(root, cache), 'rev-parse', 'HEAD'), revision);
  assert.ok(!exists(root, '.business-ai-kit/backups'));
});

test('reject malformed or colliding names, partial skills, extra grants and executable substitutions', () => {
  const root = fresh();
  for (const name of ['skill-creator', 'synced', 'anthropic-skills', '../escape', 'a--b', 'X', 'a'.repeat(65)]) {
    assert.match(create(root, name, '', 1), /task name/);
  }
  write(root, skills + '/other/SKILL.md', '---\nname: "draft-orders"\n---\nOwner workflow');
  assert.match(create(root, 'draft-orders', '', 1), /already uses/);
  fs.unlinkSync(path.join(root, skills, 'other/SKILL.md'));
  write(root, skills + '/other/assets/embedded/SKILL.md', '---\nname: existing-job\n---\nNested workflow');
  assert.match(create(root, 'existing-job', '', 1), /already uses/);
  write(root, '.claude/commands/check-orders.md', 'Keep this command');
  assert.match(create(root, 'check-orders', '', 1), /command already uses/);
  for (const body of ['---\n', 'allowed-tools: Bash\n---\nDraft.', '---\n!`echo test`', '---\n```!\necho test\n```']) {
    create(root, 'draft-orders', '---\nname: draft-orders\ndescription: Draft order notices.\n' + body, 1);
    assert.ok(!exists(root, skills + '/draft-orders'));
  }
});

test('preserve a custom hook and refuse an occupied or redirected skill path', () => {
  const root = fresh();
  const hook = '.git/hooks/pre-commit';
  write(root, hook, '# Custom secret_scan.mjs hook');
  blocked(root, 'Scripts/install_git_hooks.mjs');
  assert.equal(read(root, hook), '# Custom secret_scan.mjs hook');
  for (const host of ['.agents', '.claude']) fs.unlinkSync(path.join(root, host, 'skills'));
  write(root, '.claude/skills/notes', 'Keep my workflows');
  blocked(root, 'Scripts/link_skills.mjs');
  assert.equal(read(root, '.claude/skills/notes'), 'Keep my workflows');
  assert.ok(!exists(root, '.agents/skills'));
  const other = fs.mkdtempSync(path.join(temp, 'other '));
  fs.renameSync(path.join(root, '.claude'), path.join(root, 'custom'));
  fs.symlinkSync(other, path.join(root, '.claude'), 'junction');
  blocked(root, 'Scripts/link_skills.mjs');
  assert.deepEqual(fs.readdirSync(other), []);
});
