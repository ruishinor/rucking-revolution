# Privacy Ops Runbook

## Scope
- Browser-side state covered by self-service tools: `theme`, `cookie_consent`, `cookie_consent_timestamp`, `cookie_preferences`
- Server-side records: newsletter submissions, contact emails, moderation or abuse-prevention records where applicable

## DPIA Summary
- Purpose limitation: collect only the minimum data required to deliver the requested feature or support response
- Data minimization: avoid unnecessary prompt, form, and log payload content
- Storage limitation: keep browser-side settings only on the user device until changed or erased
- Integrity and confidentiality: use HTTPS, CSP, same-origin API protections, request size limits, and rate limiting
- Human in the loop: any deletion request that could affect server-side records requires human review before completion

## Article 17 Erasure Flow
1. User clears browser-side state with the self-service tool on `/privacy`
2. User contacts `info@ruckingrevolution.org` if server-side records may exist
3. Reviewer confirms the request scope and identity using the least intrusive method available
4. Reviewer deletes applicable records and records the completion outcome outside customer-facing logs

## Article 20 Export Flow
1. User generates a browser-side export from `/privacy`
2. If server-side records are requested, support prepares a minimized export package
3. Export packages should omit unrelated operational metadata and third-party secrets

## Logging Rules
- Do log: request id, redacted requester key, route, timestamp, high-level outcome
- Do not log: raw CSP payloads, full URLs with query strings, email contents, full form bodies, user agents, or IP addresses

## Third-Party Transfer Notes
- Review every external service for EEA transfer implications before enabling it
- Prefer static, local, or client-side mechanics over new analytics or ad platforms
- No Google or Gemini telemetry, models, or tracking is part of this workflow
