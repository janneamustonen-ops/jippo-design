# JIPPO Design System

The brand system for **JIPPO** (JIPPO Joensuu) — a Finnish football club from
Joensuu. The system codifies the club's bold, athletic identity into reusable
tokens, components, and templates so any matchday graphic, social post, slide,
or web view ships on-brand.

> **Tagline / brand idea:** **"ASENNE PUNAISELLA"** — *Attitude in red.*
> JIPPO is about passion for the game, the community around the club, and
> speaking to a broad, multi-generational crowd of supporters.

---

## Sources

Everything here was reverse-engineered from the club's official brand package
(in `uploads/`, copied into `assets/`):

- **Brand identity deck** (`JIPPO ilme.jpg`, `jippo-ilme*.jpg`, `sivu*.jpg`) —
  the graphic guidelines ("Graafinen ohjeisto"): logo, colors, type, patterns,
  layouts, merch mockups.
- **Logos** — vertical & horizontal lockups, dark-text and white-text variants,
  plus the standalone shield crest (`JIPPO_logo_*`, `JIPPO-profiili*`).
- **Pattern artwork** — the signature diagonal halftone "slash" pattern in red,
  black, and red-on-black (`Pattern*.jpg`, `Pattern.svg`).
- **Templates** (PSD/INDD, not directly readable here) — social post bases,
  matchday ("kotiottelu"), gameday ("pelipäivä"), player contract, roll-up.
- `jippo_some_post.html` — a sample social graphic.

> **Fonts:** headline type is **Noka Bold** (the club's licensed face,
> self-hosted in `assets/fonts/`); body type is **Montserrat**.
> See *Visual Foundations → Type*.

---

## Content Fundamentals

How JIPPO writes.

- **Language:** Primarily **Finnish**. Copy is short, punchy, declarative.
- **Casing:** Headlines are **ALL CAPS**, tight and loud — e.g.
  `ASENNE PUNAISELLA`, `UUSI KAUSI ALKAA 1.4.2025`, `TÄTÄ FONTTIA KÄYTETÄÄN
  OTSIKOISSA`. Body copy is sentence case.
- **Voice:** Confident, direct, communal. It rallies ("we", the team, the
  crowd) rather than addressing one reader. Pride in the club and the city of
  Joensuu runs through it.
- **Tone:** Athletic and emotive but not aggressive — celebration, grit,
  belonging. Think terrace chant, not corporate.
- **Numbers & data:** Fixtures, dates, kickoff times, scores and squad numbers
  are first-class content — set in heavy display or mono, often on red/black.
  Format dates Finnish-style (`1.4.2025`, `KE 19.6. KLO 18:30`).
- **Emoji:** Not part of the brand. Avoid in official graphics.
- **Vibe in one line:** matchday intensity, red-hot, working-class football
  pride.

Example fragments (from the real materials):
`ASENNE PUNAISELLA` · `JIPPO – PK-35` · `KE 19.6. KLO 18:30` ·
`UUSI KAUSI ALKAA 1.4.2025` · `KAUSIKORTIT MYYNNISSÄ NYT` · `JIPPO JOENSUU`.

---

## Visual Foundations

- **Colors.** A tight, high-contrast palette: **JIPPO red `#EA0B2A`**, **deep
  black `#0A0A0A` / true black**, **white**, and a **silver/steel `#A7A9AC`**
  metallic accent (the shield's outline). No pastels, no secondary hues. Red is
  the hero; black and white carry structure; silver is a sparing trim.
- **Type.** Two families. **Display = Noka Bold** (self-hosted), always
  **UPPERCASE**, heavy, tight tracking, frequently stacked over 2–3 lines for
  impact. **Body/UI = Montserrat**, regular/medium for legibility. Mono
  (Spline Sans Mono) for scoreboards & stats. Strong size jumps — big loud
  headline, calm small body.
- **Backgrounds.** Three worlds: (1) **flat red**, (2) **flat black/deep
  black**, (3) **black-and-white action photography** of players, almost always
  desaturated to grayscale and often dimmed with a dark overlay so red/white
  type pops. Full-bleed imagery is common.
- **The pattern.** The defining motif is a **diagonal "slash" pattern** — bold
  angled bars that dissolve into a **halftone diamond/checker** at one edge,
  evoking speed and motion. Comes in red, black, and red-on-black. Used as
  full backgrounds, edge accents, framing borders, and on merch. (`assets/pattern*`).
- **Diagonal cuts.** Beyond the pattern, layouts use **angled edges and skewed
  blocks** (~12°) to slice images and color fields — energetic, never static.
- **The rule.** A signature **thin horizontal hairline** (red on dark, white on
  red/photo) spans the layout with the **shield crest or a label parked at one
  end** — a recurring header/divider device.
- **Corners & shape.** **Sharp.** Near-zero radius on blocks and image frames;
  controls use a restrained 4–6px at most; only tags/chips go pill. The brand
  reads architectural and decisive.
- **Borders.** Hard and high-contrast — black on light, red or white hairlines
  on dark. Photos sometimes sit inside a **colored frame/mat** (red border
  around a b&w photo).
- **Shadows.** Minimal. Flat fills dominate; soft glows are avoided. Cards lift
  with a subtle shadow at most. No neumorphism, no heavy drop shadows.
- **Gradients.** Essentially none as decoration. The only "gradient" is the
  **halftone dissolve** built into the pattern. Avoid bluish/purple gradients
  entirely.
- **Transparency & blur.** Used as a **dark photo overlay** (`assets/dark-overlay.png`)
  to knock back imagery for legibility. Glassmorphism/blur is not a brand trait.
- **Imagery treatment.** Cool, **grayscale**, gritty, high-contrast action and
  celebration shots. Color enters only through the red graphic layer on top.
- **Motion.** Quick and athletic — short fades and slides, decisive easing
  (`--ease-out`). No bounce, no playful overshoot, no infinite loops on content.
- **Hover / press.** Hover = shift toward the darker red (`--jippo-red-dark`) or
  raise contrast; press = a slight darken/compress. Restrained, never bouncy.
- **Layout rules.** Fixed crest/wordmark anchored to a corner; the red/white
  rule as header; generous black or red negative space around a single loud
  message; content frequently bottom- or edge-aligned.

---

## Iconography

JIPPO's identity is **photographic and typographic, not icon-driven** — the
official materials contain almost no UI icons. Guidance for system work:

- **The crest is the primary mark.** The **shield with the angular "J"** (red
  fill, silver outline, white letter) is the dominant graphic device and stands
  in for an icon system. Use `assets/crest.png` (transparent crest).
- **No bundled icon font or SVG icon set** ships with the brand. When UI work
  genuinely needs icons (nav, controls, stats), use **Lucide**
  (https://lucide.dev) via CDN — clean, geometric, even stroke weight that
  matches the brand's sharp, athletic feel. **This is a substitution; flag it**
  and keep icons sparse, monochrome (black / white / red), never decorative.
- **No emoji.** Not used in brand graphics.
- **Unicode/decorative glyphs** are not a brand trait — prefer the crest, the
  pattern, and bold type for visual interest.

---

## Index / Manifest

Root:
- `styles.css` — global entry point (link this). Pure `@import` manifest.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `fonts.css`, `base.css`.
- `assets/` — logos, crests, patterns, overlay, and a few b&w photos.
- `readme.md` — this guide. · `SKILL.md` — portable skill wrapper.

Foundations — 14 specimen cards in `guidelines/` (Colors · Type · Spacing · Brand).
Components — `components/` (see each `*.prompt.md`):
- `forms/` — `Button`, `Input`
- `core/` — `Badge`, `Card`, `SectionRule`
- `brand/` — `Crest`
- `sport/` — `ScoreLine`, `StatBlock`
UI kit — `ui_kits/matchday/` — interactive JIPPO club site (home · fixtures+tickets · live).
Slides — `slides/` — 4 JIPPO-styled 1280×720 templates (title · section · stat · matchup).

**Component namespace:** `window.JIPPODesignSystem_cef23b` — e.g.
`const { Button, ScoreLine } = window.JIPPODesignSystem_cef23b`.
