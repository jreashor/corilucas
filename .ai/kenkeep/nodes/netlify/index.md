# kenkeep Index: netlify

↑ Parent: [kenkeep](../index.md)

> kenkeep navigation: the injected body above is the root index node, the top-level catalog of branches and root-level leaves. Do not expect the whole knowledge base here; descend on demand. Read the root index node, pick one or more branches whose intent and tags match your task (several branches can be relevant), and read those branch `index.md` nodes. Descend further only where the task needs it, opening only the leaves you have confirmed are relevant. Follow each leaf's `relates_to` and `depends_on` cross edges to reach related leaves in other branches. You decide how deep to go per branch.

> This index only orients you; leaves hold the durable guidance. Open at least one relevant leaf before acting.

## Subfolders
_None._

## Conventions (how we build)
- Open [**Contact form submits to Netlify Forms via a hidden static form**](practice-contact-form-uses-netlify-forms.md) to learn about: The contact form posts url-encoded data to /__forms.html; that static file registers the form with Netlify. Field names must stay in sync between the two files, and form detection must be enabled in the Netlify dashboard. #forms #netlify #contact #testimonials
- Open [**Verified work merges straight to main without preview deploys**](practice-verified-work-merges-straight-to-main-without-preview-deploys.md) to learn about: Work verified locally (build, lint, browser check) is committed and merged to main directly; no Netlify deploy previews or staging step. #workflow #deployment #git #netlify
- Open [**Tests sit beside the code and CI is manual-only, so run the checks locally**](practice-tests-sit-beside-the-code-and-ci-is-manual-only-so-run-the-checks-locally.md) to learn about: Unit tests live next to their source files; GitHub Actions CI is manual-only, so run pnpm check and pnpm test:e2e before pushing. #testing #ci #workflow
- Open [**Third-party scripts, fonts and embeds need a CSP update in next.config.ts**](practice-third-party-scripts-fonts-and-embeds-need-a-csp-update-in-next-config-ts.md) to learn about: The site sends a static same-origin CSP from next.config.ts; any new external origin must be added there or the browser blocks it and the e2e security tests fail. #security #csp #headers #netlify

## Components (what exists)
- Open [**Site is hosted on Netlify at corilucas.ca**](map-site-is-hosted-on-netlify.md) to learn about: Production runs on Netlify under corilucas.ca (DNS at Hover); deploy settings live in the Netlify dashboard, not the repo. #hosting #deployment #netlify #dns

## By topic

### #netlify
- Open [**Site is hosted on Netlify at corilucas.ca**](map-site-is-hosted-on-netlify.md) — Production runs on Netlify under corilucas.ca (DNS at Hover); deploy settings live in the Netlify dashboard, not the repo.
- Open [**Verified work merges straight to main without preview deploys**](practice-verified-work-merges-straight-to-main-without-preview-deploys.md) — Work verified locally (build, lint, browser check) is committed and merged to main directly; no Netlify deploy previews or staging step.
- Open [**Contact form submits to Netlify Forms via a hidden static form**](practice-contact-form-uses-netlify-forms.md) — The contact form posts url-encoded data to /__forms.html; that static file registers the form with Netlify. Field names must stay in sync between the two files, and form detection must be enabled in the Netlify dashboard.
### #deployment
- Open [**Site is hosted on Netlify at corilucas.ca**](map-site-is-hosted-on-netlify.md) — Production runs on Netlify under corilucas.ca (DNS at Hover); deploy settings live in the Netlify dashboard, not the repo.
- Open [**Verified work merges straight to main without preview deploys**](practice-verified-work-merges-straight-to-main-without-preview-deploys.md) — Work verified locally (build, lint, browser check) is committed and merged to main directly; no Netlify deploy previews or staging step.
### #workflow
- Open [**Verified work merges straight to main without preview deploys**](practice-verified-work-merges-straight-to-main-without-preview-deploys.md) — Work verified locally (build, lint, browser check) is committed and merged to main directly; no Netlify deploy previews or staging step.
- Open [**Tests sit beside the code and CI is manual-only, so run the checks locally**](practice-tests-sit-beside-the-code-and-ci-is-manual-only-so-run-the-checks-locally.md) — Unit tests live next to their source files; GitHub Actions CI is manual-only, so run pnpm check and pnpm test:e2e before pushing.
### #ci
- Open [**Tests sit beside the code and CI is manual-only, so run the checks locally**](practice-tests-sit-beside-the-code-and-ci-is-manual-only-so-run-the-checks-locally.md) — Unit tests live next to their source files; GitHub Actions CI is manual-only, so run pnpm check and pnpm test:e2e before pushing.
### #contact
- Open [**Contact form submits to Netlify Forms via a hidden static form**](practice-contact-form-uses-netlify-forms.md) — The contact form posts url-encoded data to /__forms.html; that static file registers the form with Netlify. Field names must stay in sync between the two files, and form detection must be enabled in the Netlify dashboard.
### #csp
- Open [**Third-party scripts, fonts and embeds need a CSP update in next.config.ts**](practice-third-party-scripts-fonts-and-embeds-need-a-csp-update-in-next-config-ts.md) — The site sends a static same-origin CSP from next.config.ts; any new external origin must be added there or the browser blocks it and the e2e security tests fail.
### #dns
- Open [**Site is hosted on Netlify at corilucas.ca**](map-site-is-hosted-on-netlify.md) — Production runs on Netlify under corilucas.ca (DNS at Hover); deploy settings live in the Netlify dashboard, not the repo.
### #forms
- Open [**Contact form submits to Netlify Forms via a hidden static form**](practice-contact-form-uses-netlify-forms.md) — The contact form posts url-encoded data to /__forms.html; that static file registers the form with Netlify. Field names must stay in sync between the two files, and form detection must be enabled in the Netlify dashboard.
### #git
- Open [**Verified work merges straight to main without preview deploys**](practice-verified-work-merges-straight-to-main-without-preview-deploys.md) — Work verified locally (build, lint, browser check) is committed and merged to main directly; no Netlify deploy previews or staging step.
### #headers
- Open [**Third-party scripts, fonts and embeds need a CSP update in next.config.ts**](practice-third-party-scripts-fonts-and-embeds-need-a-csp-update-in-next-config-ts.md) — The site sends a static same-origin CSP from next.config.ts; any new external origin must be added there or the browser blocks it and the e2e security tests fail.
### #hosting
- Open [**Site is hosted on Netlify at corilucas.ca**](map-site-is-hosted-on-netlify.md) — Production runs on Netlify under corilucas.ca (DNS at Hover); deploy settings live in the Netlify dashboard, not the repo.
### #security
- Open [**Third-party scripts, fonts and embeds need a CSP update in next.config.ts**](practice-third-party-scripts-fonts-and-embeds-need-a-csp-update-in-next-config-ts.md) — The site sends a static same-origin CSP from next.config.ts; any new external origin must be added there or the browser blocks it and the e2e security tests fail.
### #testimonials
- Open [**Contact form submits to Netlify Forms via a hidden static form**](practice-contact-form-uses-netlify-forms.md) — The contact form posts url-encoded data to /__forms.html; that static file registers the form with Netlify. Field names must stay in sync between the two files, and form detection must be enabled in the Netlify dashboard.
### #testing
- Open [**Tests sit beside the code and CI is manual-only, so run the checks locally**](practice-tests-sit-beside-the-code-and-ci-is-manual-only-so-run-the-checks-locally.md) — Unit tests live next to their source files; GitHub Actions CI is manual-only, so run pnpm check and pnpm test:e2e before pushing.