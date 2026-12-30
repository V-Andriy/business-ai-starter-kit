#!/usr/bin/env node
// Package public instructions only. Never walk an installed skill directory.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkInstructions } from '../Seed/Agent-Instructions/Skills/business-kit-skill-creator/scripts/workflow.mjs';

const source = fileURLToPath(new URL('../', import.meta.url));
const jobs = [
  'business-kit-skill-creator', 'plan-my-day', 'compare-supplier-quotes',
  'follow-up-on-quotes', 'Meeting-Actions', 'Business-Writing', 'Process-SOP', 'Research-Brief',
];

function readPublic(relative) {
  const file = path.join(source, relative);
  if (fs.realpathSync(file) !== file || !fs.lstatSync(file).isFile()) throw new Error('Expected a public source file.');
  return fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
}

export function portableFiles() {
  const starter = readPublic('Install.md').split('```text\n')[1]?.split('```')[0];
  if (!starter?.trim()) throw new Error('Missing chat starter.');
  const skills = jobs.map(folder => {
    const name = folder.toLowerCase();
    const markdown = readPublic('Seed/Agent-Instructions/Skills/' + folder + '/SKILL.md');
    checkInstructions(markdown, name);
    if (markdown.length >= 20000 || /\]\(|Agent-Instructions|AGENTS\.md|\bpnpm\b|\.mjs\b/.test(markdown)) {
      throw new Error('Keep the portable skill self-contained: ' + name);
    }
    // A chat has no skill picker. Keep the scope and exclusions with the job.
    const scope = markdown.match(/^description: (.+)$/m)[1];
    const body = markdown.slice(markdown.indexOf('\n---\n') + 5).trim();
    const note = body.replace(/^# .+$/m, title => title + '\n\n' + scope) + '\n';
    return { name, markdown, note };
  });
  return { starter, skills };
}

function archive(cwd, file) {
  return execFileSync('zip', ['-Xq', '-', file], { cwd, env: { ...process.env, ZIPOPT: '' } });
}

export function pack(directory) {
  const { starter, skills } = portableFiles();
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-skills-'));
  try {
    fs.mkdirSync(directory);
    for (const app of ['Chat', 'Microsoft Copilot', 'Claude']) fs.mkdirSync(path.join(directory, app));
    fs.writeFileSync(path.join(directory, 'Start here.txt'), starter);
    for (const { name, markdown, note } of skills) {
      const folder = path.join(stage, name);
      fs.mkdirSync(folder);
      fs.writeFileSync(path.join(folder, 'SKILL.md'), markdown);
      fs.writeFileSync(path.join(directory, 'Chat', name + '.txt'), note);
      fs.writeFileSync(path.join(directory, 'Microsoft Copilot', name + '.zip'), archive(folder, 'SKILL.md'));
      fs.writeFileSync(path.join(directory, 'Claude', name + '.zip'), archive(stage, name + '/SKILL.md'));
    }
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const dist = path.join(source, 'dist');
  fs.mkdirSync(dist, { recursive: true });
  if (!fs.lstatSync(dist).isDirectory()) throw new Error('Expected a local dist directory.');
  const base = path.join(dist, 'Business AI Starter Kit');
  let directory = base;
  for (let copy = 2; fs.lstatSync(directory, { throwIfNoEntry: false }); copy++) {
    directory = base + ' ' + copy;
  }
  pack(directory);
  console.log('Prepared chat notes and individual Microsoft Copilot and Claude archives in ' + directory);
}
