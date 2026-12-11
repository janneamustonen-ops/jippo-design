---
name: jippo-design
description: Use this skill to generate well-branded interfaces and assets for JIPPO (JIPPO Joensuu football club), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Using the components in code
- **Foundations:** link `styles.css` (it `@import`s every token + the `@font-face` rules). All components style themselves from the CSS custom properties it defines (e.g. `var(--jippo-red)`, `var(--font-display)`). Self-hosted fonts live in `assets/fonts/`.
- **React (production):** the components in `components/**/<Name>.jsx` are self-contained named exports that import only React and read CSS variables — copy them into your app and `import { Button } from "./Button"`. Each has a sibling `<Name>.d.ts` (props) and `<Name>.prompt.md` (usage).
- **Prototypes / static HTML:** if the compiled `_ds_bundle.js` is present, load it after React and read components off `window.JIPPODesignSystem_cef23b`; otherwise transpile the JSX with Babel-standalone (see any file in `components/**/*.card.html` for the exact pattern).
- **Assets:** reference logos/crest/patterns from `assets/` (or the `--asset-*` CSS variables). Never recolor or box the crest — use `assets/crest.png` (transparent) on any background.

## File map
- `styles.css` — global entry point (link this).
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `fonts.css`, `base.css`.
- `assets/` — logos, `crest.png`, slash patterns, b&w photos, `fonts/`.
- `components/` — `forms/` (Button, Input), `core/` (Badge, Card, SectionRule), `brand/` (Crest), `sport/` (ScoreLine, StatBlock).
- `guidelines/` — foundation specimen cards (HTML).
- `ui_kits/matchday/` — interactive club site (home · fixtures · live).
- `slides/` — 1280×720 slide templates.
- `readme.md` — full design guide (content tone, visual foundations, iconography).

## Quick reference
- **Brand:** JIPPO Joensuu — Finnish football club. Idea: **"Asenne punaisella"** (Attitude in red). Loud, athletic, communal.
- **Colors:** JIPPO red `#EA0B2A`, deep black `#0A0A0A`, white, silver `#A7A9AC`. Red is the hero; tight high-contrast palette.
- **Type:** Display = **Noka Bold** (self-hosted licensed face), always UPPERCASE/heavy. Body = **Montserrat**. Mono = Spline Sans Mono for scores/stats.
- **Motifs:** the **shield crest** (angular J), the diagonal **slash/halftone pattern**, the hairline **rule + crest** header, grayscale action photography under a dark overlay, sharp corners, minimal shadows. No emoji, no gradients (except the halftone), no purple.
- **Tokens & CSS:** link `styles.css`. Foundations in `tokens/`, specimen cards in `guidelines/`.
- **Components:** `window.JIPPODesignSystem_cef23b` — Crest, Button, Input, Badge, Card, SectionRule, ScoreLine, StatBlock. See `components/**/*.prompt.md`.
- **UI kit:** `ui_kits/matchday/` (club site). **Slides:** `slides/` (1280×720).
- **Assets:** `assets/` — logos, crests, patterns, overlay, b&w photos.
