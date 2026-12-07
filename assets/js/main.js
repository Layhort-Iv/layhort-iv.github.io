import { siteConfig } from './config.js';

const hasDOM = typeof document !== 'undefined' && typeof window !== 'undefined';
const header = hasDOM ? document.querySelector('[data-site-header]') : null;
const footer = hasDOM ? document.querySelector('[data-site-footer]') : null;
const currentPath = hasDOM ? window.location.pathname : '/';

// Supported canonical routes are static root-level .html pages (plus /) and
// case-studies/*.html. Path helpers below defensively normalize query strings,
// hashes, and trailing slashes for active-state matching without assuming the
// static host serves trailing-slash clean URLs.
export function isCaseStudyPath(pathname = currentPath) {
  const clean = (pathname || '/').split(/[?#]/)[0].replace(/\/+$/, '');
  return /(?:^|\/)case-studies(?:\/|$)/.test(clean);
}

export function getBasePath(pathname = currentPath) {
  return isCaseStudyPath(pathname) ? '../' : './';
}

export function resolveNavUrl(href, pathname = currentPath) {
  if (!href) return '';
  if (/^(?:[a-z]+:)?\/\//i.test(href) || href.startsWith('/')) return href;
  return `${getBasePath(pathname)}${href.replace(/^\.\//, '')}`;
}

export function resolveAssetUrl(value, pathname = currentPath) {
  if (!value) return '';
  if (/^(?:[a-z]+:)?\/\//i.test(value) || value.startsWith('/')) return value;
  return `${getBasePath(pathname)}${value.replace(/^\.\//, '')}`;
}

const navItems = [
  { href: 'about.html', label: 'Profile' },
  { href: 'work.html', label: 'Selected work' },
  { href: 'approach.html', label: 'Quality approach' },
  { href: 'services.html', label: 'QA services' }
];

export function currentFile(pathname = currentPath) {
  const clean = (pathname || '/').split(/[?#]/)[0].replace(/\/+$/, '');
  if (!clean) return 'index.html';
  const segment = clean.split('/').pop();
  if (!segment) return 'index.html';
  return segment.endsWith('.html') ? segment : `${segment}.html`;
}

export function activeFor(href, pathname = currentPath) {
  if (isCaseStudyPath(pathname)) {
    return href === 'work.html' ? 'aria-current="page"' : '';
  }
  return currentFile(pathname) === href ? 'aria-current="page"' : '';
}

if (header) {
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="site-header__inner wrap">
      <a class="wordmark" href="${resolveNavUrl('index.html')}" aria-label="${siteConfig.name}, home" ${activeFor('index.html')}>
        <span class="wordmark__mark">IL<span>.</span></span>
        <span class="wordmark__name">${siteConfig.name}</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
        <span class="menu-toggle__label">Menu</span><span class="menu-toggle__icon" aria-hidden="true"></span>
      </button>
      <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
        ${navItems.map(item => `<a href="${resolveNavUrl(item.href)}" ${activeFor(item.href)}>${item.label}</a>`).join('')}
        <a class="nav-contact" href="${resolveNavUrl('contact.html')}" ${activeFor('contact.html')}>Get in touch <span aria-hidden="true">↗</span></a>
      </nav>
    </div>`;
}

if (footer) {
  const externalArrow = '<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>';
  const socials = [
    siteConfig.linkedin ? `<a href="${siteConfig.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ${externalArrow}</a>` : '',
    siteConfig.github ? `<a href="${siteConfig.github}" target="_blank" rel="noopener noreferrer">GitHub ${externalArrow}</a>` : '',
    siteConfig.email ? `<a href="mailto:${siteConfig.email}">Email <span aria-hidden="true">↗</span></a>` : ''
  ].filter(Boolean).join('');

  footer.innerHTML = `
    <div class="footer-main wrap">
      <div>
        <p class="eyebrow">A considered approach to software quality</p>
        <p class="footer-statement">Make quality visible.<br><span>Make decisions with evidence.</span></p>
      </div>
      <div class="footer-links">
        <p class="eyebrow">Explore</p>
        <a href="${resolveNavUrl('work.html')}">Selected work</a>
        <a href="${resolveNavUrl('approach.html')}">Quality approach</a>
        <a href="${resolveNavUrl('services.html')}">QA services</a>
        <a href="${resolveNavUrl('contact.html')}">Contact</a>
      </div>
      <div class="footer-links">
        <p class="eyebrow">Elsewhere</p>
        ${socials || '<span class="muted-note">Professional links can be added before publishing.</span>'}
        ${siteConfig.resume ? `<a href="${resolveAssetUrl(siteConfig.resume)}" target="_blank" rel="noopener noreferrer">Resume ${externalArrow}</a>` : ''}
      </div>
    </div>
    <div class="footer-bottom wrap">
      <span>© <span data-year></span> ${siteConfig.name}</span>
      <span>${siteConfig.location}</span>
      <a href="#">Back to top <span aria-hidden="true">↑</span></a>
    </div>`;
}

if (hasDOM) {
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-name]').forEach(node => node.textContent = siteConfig.name);
  document.querySelectorAll('[data-role]').forEach(node => node.textContent = siteConfig.role);
}

const menuButton = hasDOM ? document.querySelector('.menu-toggle') : null;
const navigation = hasDOM ? document.querySelector('.primary-nav') : null;
if (menuButton && navigation) {
  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (restoreFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      closeMenu({ restoreFocus: true });
    }
  });
  document.addEventListener('click', event => {
    if (navigation.classList.contains('is-open') && header && !header.contains(event.target)) {
      closeMenu();
    }
  });
  window.addEventListener('resize', () => {
    if (navigation.classList.contains('is-open') && window.innerWidth > 680) {
      closeMenu();
    }
  });
}

if (hasDOM) {
  const emailLinks = document.querySelectorAll('[data-email-link]');
  emailLinks.forEach(link => {
    if (siteConfig.email) {
      link.href = `mailto:${siteConfig.email}`;
      link.textContent = siteConfig.email;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });

  const socialLinks = document.querySelectorAll('[data-social="linkedin"], [data-social="github"]');
  socialLinks.forEach(link => {
    const key = link.dataset.social;
    const value = siteConfig[key];
    if (value) {
      link.href = value;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });

  const resumeLinks = document.querySelectorAll('[data-resume-link]');
  resumeLinks.forEach(link => {
    if (siteConfig.resume) {
      link.href = resolveAssetUrl(siteConfig.resume);
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });

  const copyButtons = document.querySelectorAll('[data-copy-email]');
  copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
      if (!siteConfig.email || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(siteConfig.email);
        const original = button.textContent;
        button.textContent = 'Email copied';
        window.setTimeout(() => button.textContent = original, 1800);
      } catch {
        button.textContent = 'Copy unavailable';
      }
    });
  });
}
