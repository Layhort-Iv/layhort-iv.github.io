import test from 'node:test';
import assert from 'node:assert/strict';
import { activeFor, currentFile, isCaseStudyPath } from '../assets/js/main.js';

test('currentFile normalizes root, clean URLs, trailing slashes, and html files', () => {
  const cases = [
    ['/', 'index.html'],
    ['/index.html', 'index.html'],
    ['/about', 'about.html'],
    ['/about/', 'about.html'],
    ['/about.html', 'about.html'],
    ['/work/', 'work.html'],
    ['/approach', 'approach.html'],
    ['/services/', 'services.html'],
    ['/contact', 'contact.html'],
    ['/case-studies/api-automation', 'api-automation.html'],
    ['/case-studies/api-automation/', 'api-automation.html'],
    ['/case-studies/ui-regression.html', 'ui-regression.html'],
    ['/case-studies/platform-quality/', 'platform-quality.html']
  ];

  for (const [pathname, expected] of cases) {
    assert.equal(currentFile(pathname), expected, `Expected ${pathname} -> ${expected}`);
  }
});

test('isCaseStudyPath matches case-study paths with or without trailing slash', () => {
  assert.equal(isCaseStudyPath('/'), false);
  assert.equal(isCaseStudyPath('/about'), false);
  assert.equal(isCaseStudyPath('/about/'), false);
  assert.equal(isCaseStudyPath('/work/'), false);
  assert.equal(isCaseStudyPath('/case-studies-archive/item'), false);

  assert.equal(isCaseStudyPath('/case-studies'), true);
  assert.equal(isCaseStudyPath('/case-studies/'), true);
  assert.equal(isCaseStudyPath('/case-studies/api-automation'), true);
  assert.equal(isCaseStudyPath('/case-studies/api-automation/'), true);
  assert.equal(isCaseStudyPath('/case-studies/api-automation.html'), true);
});

test('activeFor activates the right navigation item for standard, clean, and trailing-slash paths', () => {
  assert.equal(activeFor('index.html', '/'), 'aria-current="page"');
  assert.equal(activeFor('index.html', '/index.html'), 'aria-current="page"');
  assert.equal(activeFor('about.html', '/'), '');

  assert.equal(activeFor('about.html', '/about'), 'aria-current="page"');
  assert.equal(activeFor('about.html', '/about/'), 'aria-current="page"');
  assert.equal(activeFor('index.html', '/about/'), '');

  assert.equal(activeFor('work.html', '/work/'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/case-studies/api-automation'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/case-studies/api-automation/'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/case-studies/ui-regression.html'), 'aria-current="page"');
  assert.equal(activeFor('work.html', '/case-studies/platform-quality.html'), 'aria-current="page"');

  assert.equal(activeFor('contact.html', '/contact'), 'aria-current="page"');
  assert.equal(activeFor('contact.html', '/contact/'), 'aria-current="page"');
  assert.equal(activeFor('contact.html', '/contact.html'), 'aria-current="page"');
});
