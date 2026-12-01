#!/usr/bin/env node
// Scan posts for details that must not be published from MSP/customer work.
// usage: npm run check:sensitive [-- <file or dir> ...]   (default: src/content/posts)
// Exit 1 on any error. Add company and customer names to .sensitive-words (git-ignored), one per line.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const targets = process.argv.slice(2);
const paths = (targets.length ? targets : ['src/content/posts']).map((p) => resolve(p));

// Values that appear in AWS documentation and are safe to publish.
const EXAMPLE_ACCOUNTS = new Set(['123456789012', '111122223333', '444455556666', '555555555555']);
const EXAMPLE_KEYS = new Set(['AKIAIOSFODNN7EXAMPLE']);
const EXAMPLE_EMAIL = /@(example\.(com|org|net)|users\.noreply\.github\.com)$/i;

const rules = [
  {
    level: 'error',
    name: 'AWS access key ID',
    re: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/g,
    skip: (m) => EXAMPLE_KEYS.has(m),
  },
  {
    level: 'error',
    name: 'AWS account ID (12 digits)',
    re: /(?<!\d|\d\.)\d{12}(?!\d|\.\d)/g,
    // Article IDs in ordinary links (e.g. help-center URLs) are not account IDs; AWS URLs still count.
    skip: (m, line, index) => EXAMPLE_ACCOUNTS.has(m) || inNonAwsUrl(line, index),
  },
  { level: 'error', name: 'private key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  {
    level: 'error',
    name: 'secret-like assignment',
    re: /\b(secret|password|passwd|api[_-]?key|token)\b\s*[:=]\s*['"]?[A-Za-z0-9/+_\-]{12,}/gi,
  },
  {
    level: 'error',
    name: 'email address',
    re: /[\w.+-]+@[\w-]+(\.[\w-]+)+/g,
    skip: (m) => EXAMPLE_EMAIL.test(m),
  },
  { level: 'error', name: 'template guide left in post', re: /<!--\s*가이드:|\bTODO\b/g },
  {
    level: 'warn',
    name: 'public IPv4 address',
    re: /\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b/g,
    skip: (m) => isPrivateOrDocIp(m),
  },
  {
    level: 'warn',
    name: 'internal hostname',
    re: /\b[\w-]+(\.[\w-]+)*\.(internal|corp|local|lan|intra)\b/gi,
    skip: (m) => /(^|\.)cluster\.local$/i.test(m),
  },
];

function inNonAwsUrl(line, index) {
  for (const u of line.matchAll(/https?:\/\/[^\s)>\]"']+/g)) {
    if (index >= u.index && index < u.index + u[0].length) return !/aws|amazon/i.test(u[0]);
  }
  return false;
}

function isPrivateOrDocIp(ip) {
  const [a, b, c] = ip.split('.').map(Number);
  if ([a, b, c].some((n) => n > 255)) return true; // not an IP (e.g. a version number)
  return (
    a === 10 ||
    a === 127 ||
    a === 0 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 169 && b === 254) ||
    (a === 192 && b === 0 && c === 2) ||
    (a === 198 && b === 51 && c === 100) ||
    (a === 203 && b === 0 && c === 113) ||
    (a === 100 && b >= 64 && b <= 127)
  );
}

const denyFile = join(root, '.sensitive-words');
const denyWords = existsSync(denyFile)
  ? readFileSync(denyFile, 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
  : [];
for (const word of denyWords) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  rules.push({ level: 'error', name: `denylisted word "${word}"`, re: new RegExp(escaped, 'gi') });
}

function collect(p) {
  if (!existsSync(p)) return [];
  if (statSync(p).isDirectory()) return readdirSync(p).flatMap((f) => collect(join(p, f)));
  return /\.(md|mdx)$/.test(p) ? [p] : [];
}

const files = paths.flatMap(collect);
let errors = 0;
let warnings = 0;

for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const rule of rules) {
      for (const m of line.matchAll(rule.re)) {
        if (rule.skip?.(m[0], line, m.index)) continue;
        const where = `${relative(process.cwd(), file)}:${i + 1}`;
        console.log(`${rule.level.toUpperCase()} ${where} ${rule.name}: ${m[0]}`);
        rule.level === 'error' ? errors++ : warnings++;
      }
    }
  });
  if (/^draft:\s*true\s*$/m.test(lines.join('\n')) && file.includes('src/content/posts')) {
    console.log(`WARN ${relative(process.cwd(), file)} has draft: true and will not be published`);
    warnings++;
  }
}

if (!denyWords.length) {
  console.log('note: .sensitive-words not found; company and customer names are not being checked');
}
console.log(`checked ${files.length} file(s): ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
