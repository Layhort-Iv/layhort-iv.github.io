# Iv Layhort — Senior QA Engineer Portfolio

Updated 8 December 2026 to align the portfolio website and downloadable resume with the latest finalized resume.

## Audience

- **Hiring teams:** professional profile, career progression, technical strengths and evidence-based case studies.
- **Product teams:** part-time and project-based QA support focused on web applications, APIs, automation and practical quality improvement.

## Run locally

Requirements: Node.js 18 or newer. There are no runtime dependencies.

```bash
npm run dev
```

Open <http://localhost:4173> and stop the server with `Ctrl+C`.

## Site map

- `index.html` — introduction, evidence metrics and routes for hiring teams and product teams
- `about.html` — professional profile, role progression, technical capabilities and education
- `work.html` — filterable case-study index
- `case-studies/api-automation.html` — 731 API scenarios across 300 endpoints, additional Senior-level items and endpoint onboarding improvement
- `case-studies/ui-regression.html` — 234-scenario suite, 14h to at most 2h parallel execution and MagicPod migration
- `case-studies/platform-quality.html` — platform-level QA for a low-code product
- `case-studies/quality-collaboration.html` — developer test reviews, defect feedback and mentoring 7 manual QA engineers
- `approach.html` — quality principles, risk assessment and release readiness
- `services.html` — part-time and project-based QA support
- `contact.html` — professional contact details and resume link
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
