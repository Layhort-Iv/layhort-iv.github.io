import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  activeFor,
  currentFile,
  getBasePath,
  isCaseStudyPath,
  resolveAssetUrl,
  resolveNavUrl
} from '../assets/js/main.js';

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

test('main navigation follows approved 6-item order and includes downloadable resume', async () => {
  const mainJs = await readFile(resolve(root, 'assets/js/main.js'), 'utf8');
  const order = ['Home', 'Work', 'Quality Approach', 'Profile', 'Resume', 'Contact'];
  let lastIndex = -1;
  for (const label of order) {
    const idx = mainJs.indexOf(label);
    assert.ok(idx > lastIndex, `Expected "${label}" in main navigation in order`);
    lastIndex = idx;
  }
  assert.match(mainJs, /download="Iv_Layhort_Senior_QA_Engineer_Resume_Final\.pdf"/);
});

test('work page shows exactly four case studies and separates Quality Engineering Framework', async () => {
  const html = await readFile(resolve(root, 'work.html'), 'utf8');
  const cardMatches = html.match(/class="project-card"/g) || [];
  assert.equal(cardMatches.length, 4);
  assert.doesNotMatch(html, /05 \/ Quality practice/);
  assert.match(html, /Quality Engineering Framework/);
  assert.match(html, /href="approach\.html"/);
});

test('approach page covers all 10 lifecycle quality areas', async () => {
  const html = await readFile(resolve(root, 'approach.html'), 'utf8');
  const topics = [
    'Requirements analysis and clarification',
    'Risk assessment and prioritization',
    'Test strategy and planning',
    'Test design and coverage',
    'Automation strategy',
    'API, UI, integration, and non-functional testing',
    'CI/CD quality integration',
    'Defect investigation and management',
    'Release readiness assessment',
    'Continuous quality improvement'
  ];
  for (const topic of topics) {
    assert.ok(html.includes(topic), `Missing topic in approach.html: ${topic}`);
  }
});

test('about page covers all 8 professional profile sections', async () => {
  const html = await readFile(resolve(root, 'about.html'), 'utf8');
  const sections = ['id="summary"', 'id="experience"', 'id="capabilities"', 'id="automation"', 'id="leadership"', 'id="tools"', 'id="education"', 'id="languages"'];
  for (const id of sections) {
    assert.ok(html.includes(id), `Missing section in about.html: ${id}`);
  }
});

test('all local HTML href and src targets resolve to existing files', async () => {
  for (const page of pages) {
    const html = await readFile(resolve(root, page), 'utf8');
    const dir = dirname(resolve(root, page));
    const matches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]);
    for (const target of matches) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const cleanTarget = target.split('#')[0].split('?')[0];
      if (!cleanTarget) continue;
      const resolved = cleanTarget.startsWith('/')
        ? resolve(root, cleanTarget.slice(1))
        : resolve(dir, cleanTarget);
      await access(resolved);
    }
  }
});

test('navigation URL helpers normalize clean URLs, trailing slashes, and case-study base paths', () => {
  const cases = [
    ['/', 'index.html'],
    ['/index.html', 'index.html'],
    ['/work', 'work.html'],
    ['/work/', 'work.html'],
    ['/approach', 'approach.html'],
    ['/about/', 'about.html'],
    ['/contact', 'contact.html'],
    ['/case-studies/api-automation', 'api-automation.html'],
    ['/case-studies/api-automation/', 'api-automation.html'],
    ['/case-studies/platform-quality.html', 'platform-quality.html']
  ];
  for (const [pathname, expected] of cases) {
    assert.equal(currentFile(pathname), expected, `Expected ${pathname} -> ${expected}`);
  }

  assert.equal(isCaseStudyPath('/'), false);
  assert.equal(isCaseStudyPath('/work/'), false);
  assert.equal(isCaseStudyPath('/case-studies-archive/item'), false);
  assert.equal(isCaseStudyPath('/case-studies/api-automation'), true);
  assert.equal(isCaseStudyPath('/case-studies/api-automation/'), true);

  assert.equal(getBasePath('/'), './');
  assert.equal(getBasePath('/case-studies/api-automation.html'), '../');
  assert.equal(resolveNavUrl('work.html', '/case-studies/api-automation'), '../work.html');
  assert.equal(resolveAssetUrl('resume/file.pdf', '/case-studies/api-automation.html'), '../resume/file.pdf');

  assert.equal(activeFor('index.html', '/'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/work/'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/case-studies/ui-regression'), 'aria-current="page"');
  assert.equal(activeFor('approach.html', '/approach'), 'aria-current="page"');
  assert.equal(activeFor('about.html', '/about/'), 'aria-current="page"');
  assert.equal(activeFor('contact.html', '/contact'), 'aria-current="page"');
  assert.equal(activeFor('contact.html', '/case-studies/ui-regression'), '');
});

test('pages meet core HTML, semantic landmark, link-safety, and accessibility requirements', async () => {
  for (const page of pages) {
    const html = await readFile(resolve(root, page), 'utf8');
    assert.match(html, /^<!doctype html>/i, `${page} missing doctype`);
    assert.match(html, /<html lang="en"/, `${page} missing lang="en"`);
    assert.match(html, /<meta name="viewport"/, `${page} missing viewport meta`);
    assert.match(html, /<meta name="description" content="[^"]+"/, `${page} missing meta description`);
    assert.match(html, /<title>[^<]+<\/title>/, `${page} missing title`);
    assert.match(html, /<header class="site-header" data-site-header><\/header>/, `${page} missing header mount`);
    assert.match(html, /<main id="main">/, `${page} missing main landmark`);
    assert.match(html, /<footer class="site-footer" data-site-footer><\/footer>/, `${page} missing footer mount`);

    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    assert.equal(h1Count, 1, `${page} should have exactly one <h1>`);

    for (const navTag of html.match(/<nav\b[^>]*>/g) || []) {
      assert.match(navTag, /aria-label="[^"]+"/, `${page} has <nav> without aria-label`);
    }

    for (const blankLink of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) {
      assert.match(blankLink, /rel="[^"]*noopener[^"]*noreferrer[^"]*"/, `${page} target=_blank missing noopener noreferrer`);
    }
  }

  const mainJs = await readFile(resolve(root, 'assets/js/main.js'), 'utf8');
  assert.match(mainJs, /Escape/);
  assert.match(mainJs, /aria-expanded/);
  assert.match(mainJs, /aria-label="Download resume \(PDF\)"/);

  const css = await readFile(resolve(root, 'assets/css/styles.css'), 'utf8');
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.sr-only/);
  assert.match(css, /\.skip-link/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media \(max-width: 1120px\)/);
  assert.match(css, /@media \(max-width: 850px\)/);
  assert.match(css, /@media \(max-width: 680px\)/);
});
