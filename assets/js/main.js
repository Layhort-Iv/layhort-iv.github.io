import { siteConfig } from './config.js';

const hasDOM = typeof document !== 'undefined' && typeof window !== 'undefined';
const header = hasDOM ? document.querySelector('[data-site-header]') : null;
const footer = hasDOM ? document.querySelector('[data-site-footer]') : null;
const currentPathname = hasDOM ? window.location.pathname : '/';

function cleanPath(pathname) {
  const withoutQuery = String(pathname || '/').split(/[?#]/, 1)[0];
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed || '/';
}

export function currentFile(pathname = currentPathname) {
  const clean = cleanPath(pathname);
  if (clean === '/') return 'index.html';
  const segment = clean.split('/').pop();
  if (!segment) return 'index.html';
  return segment.endsWith('.html') ? segment : `${segment}.html`;
}

export function isCaseStudyPath(pathname = currentPathname) {
  return /(?:^|\/)case-studies(?:\/|$)/.test(cleanPath(pathname));
}

export function getBasePath(pathname = currentPathname) {
  if (hasDOM && document.documentElement?.dataset.rootPaths === 'true') return '/';
  return isCaseStudyPath(pathname) ? '../' : './';
}

export function resolveNavUrl(href, pathname = currentPathname) {
  return `${getBasePath(pathname)}${String(href).replace(/^\/+/, '')}`;
}

export function resolveAssetUrl(assetPath, pathname = currentPathname) {
  return `${getBasePath(pathname)}${String(assetPath).replace(/^\/+/, '')}`;
}

export function activeFor(href, pathname = currentPathname) {
  const file = currentFile(pathname);
  const inCaseStudy = isCaseStudyPath(pathname);
  if (href === 'work.html' && (file === 'work.html' || inCaseStudy)) return 'aria-current="page"';
  if (inCaseStudy) return '';
  return file === href ? 'aria-current="page"' : '';
}

if (header) {
  const pathname = currentPathname;
  const navItems = [
    { href: 'index.html', label: 'Home' },
    { href: 'work.html', label: 'Work' },
    { href: 'approach.html', label: 'Quality Approach' },
    { href: 'about.html', label: 'Profile' },
    ...(siteConfig.resume ? [{ href: siteConfig.resume, label: 'Resume', isDownload: true }] : [])
  ];
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="site-header__inner wrap">
      <a class="wordmark" href="${resolveNavUrl('index.html', pathname)}" aria-label="${siteConfig.name} — ${siteConfig.role}">
        <span class="wordmark__mark">IL<span>.</span></span>
        <span class="wordmark__name">${siteConfig.name}</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
        <span class="menu-toggle__label">Menu</span><span class="menu-toggle__icon" aria-hidden="true"></span>
      </button>
      <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
        ${navItems.map(item => {
          if (item.isDownload) {
            return `<a href="${resolveAssetUrl(item.href, pathname)}" download="Iv_Layhort_Senior_QA_Engineer_Resume_Final.pdf" aria-label="Download resume (PDF)">${item.label} <span aria-hidden="true">↓</span></a>`;
          }
          return `<a href="${resolveNavUrl(item.href, pathname)}" ${activeFor(item.href, pathname)}>${item.label}</a>`;
        }).join('')}
        <a class="nav-contact" href="${resolveNavUrl('contact.html', pathname)}" ${activeFor('contact.html', pathname)}>Contact</a>
      </nav>
    </div>`;
}

if (footer) {
  const pathname = currentPathname;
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
        <a href="${resolveNavUrl('index.html', pathname)}">Home</a>
        <a href="${resolveNavUrl('work.html', pathname)}">Work</a>
        <a href="${resolveNavUrl('approach.html', pathname)}">Quality Approach</a>
        <a href="${resolveNavUrl('about.html', pathname)}">Profile</a>
        <a href="${resolveNavUrl('contact.html', pathname)}">Contact</a>
      </div>
      <div class="footer-links">
        <p class="eyebrow">Elsewhere</p>
        ${socials || '<span class="muted-note">Professional links are not configured.</span>'}
        ${siteConfig.resume ? `<a href="${resolveAssetUrl(siteConfig.resume, pathname)}" download="Iv_Layhort_Senior_QA_Engineer_Resume_Final.pdf" aria-label="Download resume (PDF)">Resume (PDF) ↓</a>` : ''}
      </div>
    </div>
    <div class="footer-bottom wrap">
      <span>© <span data-year></span> ${siteConfig.name}</span>
      <span>${siteConfig.location}</span>
      <a href="#main">Back to top ↑</a>
    </div>`;
}

if (hasDOM) {
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-name]').forEach(node => node.textContent = siteConfig.name);
  document.querySelectorAll('[data-role]').forEach(node => node.textContent = siteConfig.role);
}

const menuButton = hasDOM ? document.querySelector('.menu-toggle') : null;
const navigation = hasDOM ? document.querySelector('.primary-nav') : null;
const siteHeader = hasDOM ? document.querySelector('[data-site-header]') : null;

function closeMenu(restoreFocus = false) {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  if (restoreFocus) menuButton.focus();
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (navigation.classList.contains('is-open') && siteHeader && !siteHeader.contains(event.target)) closeMenu(false);
  });
  window.addEventListener('resize', () => {
    if (navigation.classList.contains('is-open') && window.innerWidth > 680) closeMenu(false);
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
