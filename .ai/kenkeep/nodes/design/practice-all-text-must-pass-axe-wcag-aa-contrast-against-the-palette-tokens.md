---
type: practice
title: All text must pass axe WCAG AA contrast against the palette tokens
description: >-
  Palette tokens and grey text opacities are tuned to 4.5:1; the axe e2e check
  fails any text below AA, so adjust tokens in globals.css rather than loosening
  the test.
tags:
  - accessibility
  - contrast
  - design
  - palette
kk_schema_version: 3
kk_id: practice-all-text-must-pass-axe-wcag-aa-contrast-against-the-palette-tokens
kk_derived_from:
  - '5d216fca-f4a2-4fe8-9211-b6e4743dfb77:practice:1'
kk_relates_to:
  - practice-text-over-images-must-meet-wcag-aa-contrast
kk_depends_on: []
kk_confidence: high
---
Every text and background pairing on the site must reach WCAG AA (4.5:1 for normal text), not only text over photos. The Playwright accessibility spec runs axe with the `color-contrast` rule enabled and fails the build below that ratio.

The palette lives in `src/app/globals.css`: `--sage` is deep enough for white button text, `--sage-dark` stays visibly darker for hover and headings, and `--warm-gray` is dark enough for placeholders. Secondary grey text uses `text-foreground/70` or higher (`/75` on the green footer bar); `/60` and `/65` fail on the cream and pale-sage backgrounds. When adding a colour or an opacity utility, check it against its actual background and fix the token instead of disabling the rule.

<!-- kk:related:start -->
# Related

- Related: [practice-text-over-images-must-meet-wcag-aa-contrast](practice-text-over-images-must-meet-wcag-aa-contrast.md)
<!-- kk:related:end -->

<!-- kk:citations:start -->
# Citations

[1] 5d216fca-f4a2-4fe8-9211-b6e4743dfb77:practice:1
<!-- kk:citations:end -->
