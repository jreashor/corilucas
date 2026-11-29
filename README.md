# corilucas.ca

Website for Cori Lucas R.Ac, a Registered Acupuncturist in Halifax and Hammonds Plains, Nova Scotia. It is a single-page [Next.js](https://nextjs.org) site (App Router, Tailwind CSS) with booking links for two clinics and a contact form.

## Getting started

Use the Node version in `.nvmrc` (24) and pnpm (the version is pinned in `package.json`, so Corepack will pick it up):

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The page lives in `src/app/page.tsx` and updates as you edit it.

Other scripts:

```bash
pnpm build   # production build
pnpm start   # serve the production build
pnpm lint    # ESLint (zero warnings allowed)
pnpm format  # Prettier: rewrite files (pnpm format:check only checks)
pnpm typecheck  # tsc --noEmit
pnpm test    # Vitest unit tests
pnpm test:e2e   # Playwright against a production build (desktop + mobile)
pnpm check   # lint + format check + typecheck + unit tests
```

## Testing

- **Unit tests** (Vitest, `src/**/*.test.ts(x)`) cover the FAQ data, `FaqSection`, `ClinicCard`, `robots` and `sitemap`.
- **End-to-end tests** (Playwright, `e2e/`) build the site, serve it with `next start` and check what visitors and crawlers get: sections and links, the FAQ accordion, the contact form's Netlify payload, JSON-LD validity, that the FAQ text equals its schema, that phone numbers agree between the page, the schema and `public/llms.txt`, security headers, and axe accessibility checks. First run: `pnpm exec playwright install chromium`.
- GitHub Actions (`.github/workflows/ci.yml`) can run `pnpm audit`, lint, typecheck and both test suites, but it is manual-only for now (Actions tab, Run workflow). Run `pnpm check` and `pnpm test:e2e` locally before pushing. Dependabot opens weekly update PRs.
- Known gap: axe's `color-contrast` rule is switched off in `e2e/site.spec.ts` until the palette passes WCAG AA.

## Code style

ESLint (`eslint.config.mjs`) uses Next's `core-web-vitals` and TypeScript rules plus a few strict extras, and the Playwright plugin for `e2e/`. Prettier (`.prettierrc.json`) owns formatting and sorts Tailwind classes; `eslint-config-prettier` keeps the two from clashing. Run `pnpm format` before committing; `pnpm check` fails on lint warnings or unformatted files.

## Security

Headers (CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are set in `next.config.ts`. The CSP allows inline scripts because the site is static and Next injects inline bootstrap scripts; adding any third-party script, font or embed means updating the CSP, and the e2e tests will fail until you do. Only `sharp` and `unrs-resolver` may run install scripts (`pnpm-workspace.yaml`).

## Project layout

- `src/app/page.tsx` — the home page, plus the `services` and `clinics` data and the JSON-LD graph built from them.
- `src/app/components/` — `ClinicCard` (booking card) and `ContactForm`.
- `src/app/layout.tsx` — site metadata, Open Graph and Twitter card.
- `src/app/robots.ts` and `src/app/sitemap.ts` — crawler rules and sitemap.
- `public/llms.txt` — summary of the site for AI crawlers.
- `public/__forms.html` — hidden static form that registers the contact form with Netlify.
- `public/images/` — site images. New photos must be CC0 or public domain.

When services, clinics, phone numbers or credentials change, update the page, the JSON-LD and `public/llms.txt` together so they match.

## Deployment

The site is hosted on [Netlify](https://www.netlify.com) at [corilucas.ca](https://corilucas.ca). Netlify deploys `main`; work is verified locally (build, lint, browser check) and merged straight to `main`, with no deploy-preview or staging step. There is no `netlify.toml`, so the build command, environment variables and domain settings are managed in the Netlify dashboard. DNS is managed at Hover, not Netlify.

### Contact form

The contact form posts to Netlify Forms. `public/__forms.html` declares the form so Netlify can detect it at build time, and its field names must stay in sync with `src/app/components/ContactForm.tsx`. Form detection must be enabled in the Netlify dashboard, and submissions appear there under Forms.

## License

Copyright © 2026 Cori Lucas. All rights reserved. This source is public for viewing and demonstration only; copying, reuse and AI training are not permitted. See [`LICENSE`](LICENSE).

## Project knowledge

Conventions and context for working on this repo are kept in [`.ai/kenkeep/`](.ai/kenkeep/ENTRY.md), a small knowledge base used by AI coding agents (see `AGENTS.md`).
