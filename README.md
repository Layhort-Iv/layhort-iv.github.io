# Iv Layhort — Senior QA Engineer Portfolio

A warm editorial, multi-page portfolio for two audiences:

- **Hiring teams:** professional profile, technical capabilities, experience and case studies.
- **Potential QA clients:** service scope, engagement process and practical quality approach.

The site is intentionally restrained: typography, whitespace, structured evidence and a small number of technical details. It does not use stock photos, decorative gradients, fake testimonials, fabricated client logos or animated counters.

## Run locally

Requirements: Node.js 18 or newer. There are no runtime dependencies.

```bash
npm run dev
```

Open [http://localhost:4173](http://localhost:4173).

Stop the server with `Ctrl+C`.

You can also use any static file server. For example:

```bash
python3 -m http.server 4173
```

## Site map

- `index.html` — introduction and audience routes
- `about.html` — profile, experience, skills and education
- `work.html` — filterable case-study index
- `case-studies/api-automation.html` — API automation case study
- `case-studies/ui-regression.html` — UI regression case study
- `case-studies/platform-quality.html` — low-code platform quality case study
- `approach.html` — quality principles, risk assessment and release readiness
- `services.html` — part-time and project-based QA support
- `contact.html` — configurable contact details

## Personalise before publishing

Edit `assets/js/config.js`:

```js
export const siteConfig = {
  name: 'Iv Layhort',
  role: 'Senior QA Engineer',
  email: 'your-professional-email@example.com',
  linkedin: 'https://www.linkedin.com/in/your-profile/',
  github: 'https://github.com/your-account',
  resume: './assets/Iv-Layhort-Resume.pdf',
  location: 'Phnom Penh, Cambodia'
};
```

Use your real URLs and email. Empty fields are hidden automatically. Put your approved resume PDF in `assets/` and set its path in `resume`.

## Before publishing

1. Confirm all employment dates, job titles and education details against your current resume.
2. Confirm the API and UI metrics are accurate and that you are allowed to share them.
3. Confirm whether your current employer permits the generalized platform case study.
4. Add your email, LinkedIn, GitHub and approved resume file.
5. Replace any wording that does not match the exact scope of your work.
6. Check the site on a phone and a desktop browser.
7. Deploy only to a host approved for your personal data and resume.

## Accuracy and confidentiality

- The low-code platform case study is deliberately anonymized and describes platform-level testing, not customer-built applications.
- The API and UI metrics are based on information provided for this portfolio. Verify them before publication.
- No banking case study, client engagement, certification, testimonial, production defect reduction or commercial outcome is claimed.
- Keep employer source code, customer data, internal URLs, credentials, screenshots and architecture details out of the public repository.
- The site does not contain a backend contact form. Add only contact channels you are comfortable publishing.

## Technology

- HTML pages for straightforward navigation and readable content.
- CSS for layout, typography, responsive behavior and reduced-motion support.
- Small vanilla JavaScript modules for navigation, site configuration and work filters.
- Node's built-in HTTP server for local development; no build step or package installation is required.

## Project structure

```text
iv-layhort-qa-portfolio/
├── assets/
│   ├── css/styles.css
│   ├── images/favicon.svg
│   └── js/
│       ├── config.js
│       ├── main.js
│       └── work-filter.js
├── case-studies/
├── sample-deliverables/
├── about.html
├── approach.html
├── contact.html
├── index.html
├── services.html
├── work.html
├── package.json
└── server.mjs
```
