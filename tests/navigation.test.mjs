import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [
  'index.html', 'about.html', 'work.html', 'approach.html', 'contact.html', '404.html',
  'case-studies/api-automation.html', 'case-studies/ui-regression.html',
  'case-studies/platform-quality.html', 'case-studies/quality-collaboration.html'
];

for (const page of pages) {
  test(`page exists: ${page}`, async () => access(resolve(root, page)));
}

test('homepage uses the latest corrected metrics', async () => {
  const html = await readFile(resolve(root, 'index.html'), 'utf8');
  assert.match(html, /300/);
  assert.match(html, /731/);
  assert.match(html, /14h/);
  assert.match(html, /2h/);
  assert.doesNotMatch(html, /3d\s*→\s*1d/);
});

test('API case study distinguishes Mid-level scenarios from Senior additions', async () => {
  const html = await readFile(resolve(root, 'case-studies/api-automation.html'), 'utf8');
  assert.match(html, /731/);
  assert.match(html, /approximately 20/);
  assert.match(html, /20–30 min/);
});

test('UI case study uses the corrected measured execution times', async () => {
  const html = await readFile(resolve(root, 'case-studies/ui-regression.html'), 'utf8');
  assert.match(html, /14 hours/);
  assert.match(html, /no more than 2 hours/);
  assert.match(html, /75/);
  assert.doesNotMatch(html, /3 days.*1 day/s);
});

test('resume configured in the site exists', async () => {
  const config = await readFile(resolve(root, 'assets/js/config.js'), 'utf8');
  const match = config.match(/resume:\s*'([^']+)'/);
  assert.ok(match, 'resume path should be configured');
  await access(resolve(root, match[1]));
});

test('services page is removed and career pages contain no service-offering references', async () => {
  await assert.rejects(() => access(resolve(root, 'services.html')));

  const mainJs = await readFile(resolve(root, 'assets/js/main.js'), 'utf8');
  assert.doesNotMatch(mainJs, /services\.html|QA services/i);

  const careerPages = pages.filter(p => p !== '404.html');
  for (const page of careerPages) {
    const html = await readFile(resolve(root, page), 'utf8');
    assert.doesNotMatch(html, /services\.html|part-time QA|project-based QA|QA services|freelance/i, `Unexpected service reference in ${page}`);
  }
});
