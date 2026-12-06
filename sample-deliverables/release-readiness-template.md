# Release Readiness Assessment — [Release / Build]

> Template. A QA recommendation informs the release decision; it does not replace shared release ownership.

## 1. Release context

- Product / release: [Name]
- Build: [Identifier]
- Planned release date: [Date]
- Assessment date: [Date]
- QA owner: [Name]

## 2. Verification summary

| Area | Status | Evidence / notes |
|---|---|---|
| Critical user journeys | [Pass / Fail / Partial / Not run] | [Evidence] |
| API / integration | [Status] | [Evidence] |
| UI / compatibility | [Status] | [Evidence] |
| Regression | [Status] | [Evidence] |
| Performance / security checks, where applicable | [Status] | [Evidence] |

## 3. Open defects and risks

| Issue | Severity | Impact | Workaround / mitigation | Owner | Release relevance |
|---|---|---|---|---|---|
| [Issue] | [Level] | [Impact] | [Mitigation] | [Role] | [Reason] |

## 4. Known gaps

- Untested areas: [List]
- Environment constraints: [List]
- Data or dependency limitations: [List]
- Monitoring or rollback readiness: [Notes]

## 5. QA recommendation

Choose one and explain why:

- [ ] Recommend release
- [ ] Recommend release with explicit conditions
- [ ] Recommend holding the release

**Rationale:** [Evidence, impact and remaining uncertainty]

**Conditions / mitigations:** [Required action, owner and timing]

## 6. Decision record

- Decision owner: [Role / name]
- Final decision: [Release / Hold / Other]
- Accepted residual risks: [Details]
- Decision date: [Date]
