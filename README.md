# Iv Layhort — Senior QA Engineer Portfolio

Updated 8 December 2026 to align the portfolio website and downloadable resume with the latest finalized resume.

## Audience

- **Hiring teams, recruiters, and engineering leaders:** professional profile, career progression, technical strengths, testing approach, and evidence-based case studies for Senior QA Engineer, QA Automation Engineer, QA Automation Lead, and QA Engineering Supervisor opportunities.

## Run locally

Requirements: Node.js 18 or newer. There are no runtime dependencies.

```bash
npm run dev
```

Open <http://localhost:4173> and stop the server with `Ctrl+C`.

## Site map

- `index.html` — career introduction, key achievements, selected work, approach summary, experience, and contact/resume routes
- `work.html` — filterable index of the four professional case studies and link to the Quality Engineering Framework
- `case-studies/api-automation.html` — 731 API scenarios across 300 endpoints, additional Senior-level items and endpoint onboarding improvement
- `case-studies/ui-regression.html` — 234-scenario suite, 14h to at most 2h parallel execution and MagicPod migration
- `case-studies/platform-quality.html` — platform-level QA for a low-code product
- `case-studies/quality-collaboration.html` — developer test reviews, defect feedback and mentoring 7 manual QA engineers
- `approach.html` — lifecycle quality engineering practices, risk assessment, defect communication, and release readiness
- `about.html` — professional summary, career history, capabilities, automation experience, leadership/mentoring, tools, education, and languages
- `contact.html` — professional contact details, LinkedIn, GitHub, and resume download
- `404.html` — fallback page redirecting legacy URLs back to the career portfolio
- `resume/` — latest finalized resume PDF
- `sample-deliverables/` — reusable QA templates

## Personal profile configuration

Edit `assets/js/config.js` to update email, LinkedIn, GitHub or the resume filename. Keep the resume path relative to the site root so the link works from root pages and case-study pages.

## Accuracy notes

- The 731 API automation scenarios were developed and maintained during the Mid-level QA Engineer period; approximately 20 additional automation items were implemented after promotion to Senior QA Engineer.
- The UI regression suite contains 234 scenarios: 14 created and 220 existing scenarios improved. The full sequential execution was approximately 14 hours; after optimization and parallel execution it takes no more than 2 hours.
- The mobile QA engagement in July–August 2021 was concurrent with the QA Intern period and is presented separately.
- The low-code case study describes platform-level testing only, not customer-customized applications.
- The portfolio does not claim banking project delivery, client testimonials, certifications, production defect reduction or commercial outcomes not supported by evidence.
- Work-related metrics and generalized case-study details should be published only if employer confidentiality obligations allow it.

## Technology

HTML, CSS, vanilla JavaScript modules and Node's built-in HTTP server. No package installation or build step is required.
