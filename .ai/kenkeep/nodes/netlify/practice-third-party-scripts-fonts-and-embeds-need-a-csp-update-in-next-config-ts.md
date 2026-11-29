---
type: practice
title: 'Third-party scripts, fonts and embeds need a CSP update in next.config.ts'
description: >-
  The site sends a static same-origin CSP from next.config.ts; any new external
  origin must be added there or the browser blocks it and the e2e security tests
  fail.
tags:
  - security
  - csp
  - headers
  - netlify
kk_schema_version: 3
kk_id: >-
  practice-third-party-scripts-fonts-and-embeds-need-a-csp-update-in-next-config-ts
kk_derived_from:
  - '5d216fca-f4a2-4fe8-9211-b6e4743dfb77:practice:0'
kk_relates_to:
  - map-site-is-hosted-on-netlify
kk_depends_on: []
kk_confidence: high
---
The site is fully static, so its Content-Security-Policy is a fixed header set in `next.config.ts`, not a per-request nonce policy (nonces would force dynamic rendering and lose static caching). Scripts and styles allow `'unsafe-inline'` because Next injects inline bootstrap scripts and the page embeds JSON-LD; everything else, including `connect-src` and `form-action`, is limited to same origin, and framing is denied.

Before adding any third-party script, font, analytics tag, map or iframe embed, add its origin to the matching directive in `next.config.ts`. The Playwright security specs fail on CSP violations and on any request to a non-local origin, so an unlisted embed is caught before it ships. Keep `object-src 'none'`, `base-uri 'self'` and `frame-ancestors 'none'` as they are.

<!-- kk:related:start -->
# Related

- Related: [map-site-is-hosted-on-netlify](map-site-is-hosted-on-netlify.md)
<!-- kk:related:end -->

<!-- kk:citations:start -->
# Citations

[1] 5d216fca-f4a2-4fe8-9211-b6e4743dfb77:practice:0
<!-- kk:citations:end -->
