import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../assets/js/config.js';
import {
  activeFor,
  currentFile,
  getBasePath,
  isCaseStudyPath,
  resolveAssetUrl,
  resolveNavUrl
} from '../assets/js/main.js';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const CANONICAL_ROOT_PAGES = [
  'index.html',
  'about.html',
  'work.html',
  'approach.html',
  'services.html',
  'contact.html'
];

const CANONICAL_CASE_STUDY_PAGES = [
  'case-studies/api-automation.html',
  'case-studies/ui-regression.html',
  'case-studies/platform-quality.html'
];

const ALL_CANONICAL_PAGES = [...CANONICAL_ROOT_PAGES, ...CANONICAL_CASE_STUDY_PAGES];

test('activeFor matches root (/) and homepage (/index.html) only for index.html', () => {
  for (const homePath of ['/', '/index.html', '/?ref=home', '/#main', '/index.html?v=1#main']) {
    assert.equal(activeFor('index.html', homePath), 'aria-current="page"', `Expected home active for ${homePath}`);
    for (const other of ['about.html', 'work.html', 'approach.html', 'services.html', 'contact.html']) {
      assert.equal(activeFor(other, homePath), '', `Expected ${other} inactive on ${homePath}`);
    }
  }
});

test('currentFile and activeFor match all 9 canonical static .html pages', () => {
  const navTargets = ['index.html', 'about.html', 'work.html', 'approach.html', 'services.html', 'contact.html'];

  for (const page of CANONICAL_ROOT_PAGES) {
    const pathname = `/${page}`;
    assert.equal(currentFile(pathname), page);
    for (const target of navTargets) {
      const expected = target === page ? 'aria-current="page"' : '';
      assert.equal(activeFor(target, pathname), expected, `On ${pathname}, expected activeFor(${target}) === '${expected}'`);
    }
  }

  for (const page of CANONICAL_CASE_STUDY_PAGES) {
    const pathname = `/${page}`;
    assert.equal(currentFile(pathname), page.split('/').pop());
    assert.equal(isCaseStudyPath(pathname), true);
    assert.equal(activeFor('work.html', pathname), 'aria-current="page"');
    for (const target of navTargets.filter(href => href !== 'work.html')) {
      assert.equal(activeFor(target, pathname), '', `Expected ${target} inactive on ${pathname}`);
    }
  }
});

test('case-study navigation highlighting isolates /case-studies paths without activating unrelated nav items', () => {
  assert.equal(isCaseStudyPath('/'), false);
  assert.equal(isCaseStudyPath('/work.html'), false);
  assert.equal(isCaseStudyPath('/case-studies-archive/item.html'), false);

  for (const path of [
    '/case-studies/api-automation.html',
    '/case-studies/ui-regression.html',
    '/case-studies/platform-quality.html',
    '/case-studies/index.html'
  ]) {
    assert.equal(isCaseStudyPath(path), true);
    assert.equal(activeFor('work.html', path), 'aria-current="page"');
    assert.equal(activeFor('index.html', path), '');
  }
});

test('helper-level path normalization handles trailing slashes, query strings, and hashes (unit helper only, not host routing)', () => {
  const helperCases = [
    ['/?utm_source=test', 'index.html'],
    ['/#main', 'index.html'],
    ['/about.html?section=bio#experience', 'about.html'],
    ['/about', 'about.html'],
    ['/about/', 'about.html'],
    ['/about/?ref=nav#profile', 'about.html'],
    ['/work/?filter=api', 'work.html'],
    ['/approach#risk', 'approach.html'],
    ['/services/', 'services.html'],
    ['/contact/#direct', 'contact.html'],
    ['/case-studies/api-automation', 'api-automation.html'],
    ['/case-studies/api-automation/', 'api-automation.html'],
    ['/case-studies/ui-regression.html?ref=home#outcome', 'ui-regression.html'],
    ['/case-studies/platform-quality/?mode=read#scope', 'platform-quality.html']
  ];

  for (const [pathname, expectedFile] of helperCases) {
    assert.equal(currentFile(pathname), expectedFile, `Expected helper currentFile(${pathname}) -> ${expectedFile}`);
  }

  assert.equal(activeFor('about.html', '/about/'), 'aria-current="page"');
  assert.equal(activeFor('about.html', '/about.html?x=1#experience'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/case-studies/api-automation/?ref=work#context'), 'aria-current="page"');
  assert.equal(activeFor('contact.html', '/contact/?from=services'), 'aria-current="page"');
});

test('getBasePath, resolveNavUrl, and resolveAssetUrl produce valid relative paths for all canonical routes', () => {
  for (const rootRoute of ['/', ...CANONICAL_ROOT_PAGES.map(p => `/${p}`)]) {
    assert.equal(getBasePath(rootRoute), './', `Expected './' base on ${rootRoute}`);
    assert.equal(resolveNavUrl('index.html', rootRoute), './index.html');
    assert.equal(resolveNavUrl('about.html', rootRoute), './about.html');
    assert.equal(resolveNavUrl('contact.html', rootRoute), './contact.html');
    assert.equal(
      resolveAssetUrl(siteConfig.resume, rootRoute),
      `./${siteConfig.resume}`
    );
  }

  for (const caseStudyRoute of CANONICAL_CASE_STUDY_PAGES.map(p => `/${p}`)) {
    assert.equal(getBasePath(caseStudyRoute), '../', `Expected '../' base on ${caseStudyRoute}`);
    assert.equal(resolveNavUrl('index.html', caseStudyRoute), '../index.html');
    assert.equal(resolveNavUrl('work.html', caseStudyRoute), '../work.html');
    assert.equal(resolveNavUrl('contact.html', caseStudyRoute), '../contact.html');
    assert.equal(
      resolveAssetUrl(siteConfig.resume, caseStudyRoute),
      `../${siteConfig.resume}`
    );
  }

  // Preserves absolute, protocol-relative, and root-relative URLs unchanged
  assert.equal(resolveAssetUrl('', '/'), '');
  assert.equal(resolveAssetUrl('https://example.com/cv.pdf', '/case-studies/api-automation.html'), 'https://example.com/cv.pdf');
  assert.equal(resolveAssetUrl('//cdn.example.com/cv.pdf', '/case-studies/api-automation.html'), '//cdn.example.com/cv.pdf');
  assert.equal(resolveAssetUrl('/resume/cv.pdf', '/case-studies/api-automation.html'), '/resume/cv.pdf');
  assert.equal(resolveAssetUrl('./resume/cv.pdf', '/case-studies/api-automation.html'), '../resume/cv.pdf');
});

test('all 9 canonical static HTML pages and their referenced local assets exist on disk', async () => {
  for (const page of ALL_CANONICAL_PAGES) {
    const absPage = resolve(repoRoot, page);
    assert.equal(existsSync(absPage), true, `Missing canonical page: ${page}`);

    const html = await readFile(absPage, 'utf8');
    const pageDir = dirname(absPage);

    // Check stylesheet, favicon, and module script references
    const assetMatches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]);
    for (const ref of assetMatches) {
      if (ref.startsWith('#') || /^(?:[a-z]+:)?\/\//i.test(ref) || ref.startsWith('mailto:')) continue;
      const cleanRef = ref.split(/[?#]/)[0];
      const resolvedTarget = resolve(pageDir, cleanRef);
      assert.equal(existsSync(resolvedTarget), true, `Broken local reference "${ref}" in ${page}`);
    }

    // Check generated nav URLs and resume URL resolve to real files from this page's directory
    const routePath = `/${page}`;
    for (const navHref of CANONICAL_ROOT_PAGES) {
      const generated = resolveNavUrl(navHref, routePath);
      assert.equal(existsSync(resolve(pageDir, generated)), true, `Generated nav URL "${generated}" broken on ${page}`);
    }
    if (siteConfig.resume) {
      const generatedResume = resolveAssetUrl(siteConfig.resume, routePath);
      assert.equal(existsSync(resolve(pageDir, generatedResume)), true, `Generated resume URL "${generatedResume}" broken on ${page}`);
    }
  }
});
