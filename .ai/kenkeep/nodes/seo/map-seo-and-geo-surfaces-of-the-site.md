---
type: map
title: SEO and GEO surfaces of the site
description: >-
  Where search and AI-discovery files live: robots.ts, sitemap.ts,
  public/llms.txt, layout metadata (incl. Search Console verification) and the
  JSON-LD graph in page.tsx.
tags:
  - seo
  - geo
  - structured-data
  - metadata
kk_schema_version: 3
kk_id: map-seo-and-geo-surfaces-of-the-site
kk_derived_from:
  - '5d216fca-f4a2-4fe8-9211-b6e4743dfb77:map:0'
  - '7fb3068a-61bb-465d-bcf9-cf191a1f2994:map:0'
kk_relates_to:
  - practice-contact-form-uses-netlify-forms
  - map-site-is-hosted-on-netlify
kk_depends_on: []
kk_confidence: high
---
The site is one page served at https://corilucas.ca, and its search and AI-discovery surfaces sit in a few files:

- `src/app/robots.ts` allows all crawlers, disallows `/__forms.html` (the hidden Netlify form stub) and points to the sitemap.
- `src/app/sitemap.ts` lists the single home URL.
- `public/llms.txt` summarises Cori's credentials, services, areas of focus and both clinics (addresses, phone numbers, booking links) for AI crawlers.
- `src/app/layout.tsx` holds the page metadata: `metadataBase`, canonical `/`, Open Graph and a `summary` Twitter card. The share image is the square `/images/logo.png`. It also sets `verification.google`, the `google-site-verification` meta tag that verifies the URL-prefix Search Console property for https://corilucas.ca/; keep it or the property can lose verified status (a Domain property would need a DNS TXT record instead).
- `src/app/faq.ts` holds the FAQ questions and answers (grouped), rendered by `src/app/components/FaqSection.tsx` and also emitted as the `FAQPage` node in the JSON-LD.
- `src/app/clinics.ts` holds the `clinics` and `focusAreas` data, read by `page.tsx` (page and JSON-LD) and by the tests that check `llms.txt` lists every clinic and focus area.
- `src/app/services.ts` holds the services list, rendered by `src/app/components/ServicesSection.tsx` and also emitted as the practice node's `availableService` entries in the JSON-LD.
- `src/app/page.tsx` embeds one JSON-LD `@graph` built from the same `services`, `clinics` and `faqGroups` data that render the page: `WebSite`, `WebPage`, `FAQPage`, a `Person` for Cori, a practice `MedicalBusiness` (with `areaServed` towns and an `availableService` per treatment) and a `MedicalBusiness` per clinic. Every node has an absolute `https://corilucas.ca/#...` `@id`, and Cori's `worksFor` lists the practice and both clinics.

When changing services, clinics, phone numbers or credentials, check that `llms.txt` and the JSON-LD still match the visible page; `discovery.test.ts` and the e2e structured-data tests enforce most of this.

<!-- kk:related:start -->
# Related

- Related: [practice-contact-form-uses-netlify-forms](../netlify/practice-contact-form-uses-netlify-forms.md)
- Related: [map-site-is-hosted-on-netlify](../netlify/map-site-is-hosted-on-netlify.md)
<!-- kk:related:end -->

<!-- kk:citations:start -->
# Citations

[1] 5d216fca-f4a2-4fe8-9211-b6e4743dfb77:map:0
[2] 7fb3068a-61bb-465d-bcf9-cf191a1f2994:map:0
<!-- kk:citations:end -->
