---
type: practice
title: 'Tests sit beside the code and CI is manual-only, so run the checks locally'
description: >-
  Unit tests live next to their source files; GitHub Actions CI is manual-only,
  so run pnpm check and pnpm test:e2e before pushing.
tags:
  - testing
  - ci
  - workflow
kk_schema_version: 3
kk_id: >-
  practice-tests-sit-beside-the-code-and-ci-is-manual-only-so-run-the-checks-locally
kk_derived_from:
  - '5d216fca-f4a2-4fe8-9211-b6e4743dfb77:practice:0'
kk_relates_to:
  - practice-verified-work-merges-straight-to-main-without-preview-deploys
  - map-seo-and-geo-surfaces-of-the-site
kk_depends_on: []
kk_confidence: high
---
Unit tests are colocated with the code they cover (`Component.test.tsx` beside `Component.tsx`; `discovery.test.ts`, `faq.test.ts` and `layout.test.ts` in `src/app/`). The GitHub Actions workflow is manual-only (workflow_dispatch) because of the account's Actions minutes limit, so nothing runs on push. Before pushing, run `pnpm check` (lint, format, typecheck, unit tests) and, for page, nav, form or structured-data changes, `pnpm test:e2e`. `public/llms.txt` is covered by unit tests that read it from disk (shape, services, focus areas, clinics, credentials, links) and by e2e parity checks on booking links and phone numbers. `pnpm test:coverage` reports unit coverage; `ContactForm`, `SiteNav` and `page.tsx` are covered only by e2e.

<!-- kk:related:start -->
# Related

- Related: [practice-verified-work-merges-straight-to-main-without-preview-deploys](../netlify/practice-verified-work-merges-straight-to-main-without-preview-deploys.md)
- Related: [map-seo-and-geo-surfaces-of-the-site](../seo/map-seo-and-geo-surfaces-of-the-site.md)
<!-- kk:related:end -->

<!-- kk:citations:start -->
# Citations

[1] 5d216fca-f4a2-4fe8-9211-b6e4743dfb77:practice:0
<!-- kk:citations:end -->
