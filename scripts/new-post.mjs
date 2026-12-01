#!/usr/bin/env node
// Create a draft from a template: npm run new -- <template> <slug>
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const templatesDir = join(root, 'templates');
const draftsDir = join(root, 'drafts');
const templates = readdirSync(templatesDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''));

const [template, slug] = process.argv.slice(2);

if (!template || !slug || !templates.includes(template)) {
  console.error('usage: npm run new -- <template> <slug>');
  console.error(`templates: ${templates.join(', ')}`);
  console.error('slug: lowercase English words joined by "-" (it becomes the permanent URL)');
  process.exit(1);
}

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(`invalid slug "${slug}": use lowercase letters, digits and "-" only`);
  process.exit(1);
}

const target = join(draftsDir, `${slug}.md`);
const published = join(root, 'src/content/posts', `${slug}.md`);
if (existsSync(target) || existsSync(published)) {
  console.error(`"${slug}" already exists`);
  process.exit(1);
}

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());
const body = readFileSync(join(templatesDir, `${template}.md`), 'utf8').replace('__DATE__', today);

mkdirSync(draftsDir, { recursive: true });
writeFileSync(target, body);
console.log(`created drafts/${slug}.md`);
console.log('preview: npm run dev  ->  /posts/' + slug + '/');
