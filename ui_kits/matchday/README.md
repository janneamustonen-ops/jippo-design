# Matchday — JIPPO UI Kit

A brand-faithful, interactive **JIPPO club site** built entirely from the
design-system primitives. Three click-through surfaces share a sticky header
and footer.

> **Note:** JIPPO's production website code was not provided — only the brand
> identity package. This kit is a faithful *application* of the JIPPO visual
> system to typical club-site surfaces, not a 1:1 recreation of an existing
> site. Swap in real fixtures/news/photography to ship.

## Screens (`index.html` switches between them via the nav)

- **Etusivu (Home)** — `HomeScreen.jsx`: photo hero with the "Asenne punaisella"
  headline + slash pattern, recent/next results strip, red season-stats band,
  news cards.
- **Ottelut (Fixtures)** — `FixturesScreen.jsx`: fixture list + an interactive
  ticket selector (type, quantity, live total).
- **Live** — `LiveScreen.jsx`: big scoreboard, event timeline, match stats.

## Components used

`Crest`, `Button`, `Badge`, `Card`, `SectionRule`, `ScoreLine`, `StatBlock`
from `window.JIPPODesignSystem_cef23b`, plus local screen modules
(`window.JippoHeader` / `JippoHome` / `JippoFixtures` / `JippoLive`).

## Run

Open `index.html`. It loads React + Babel + `_ds_bundle.js`, then the screen
JSX files. Copy assets/fonts with the system; all imagery resolves from
`../../assets/`.
