# Design — Rusty Parker, Machine Learning Engineer

## Direction & Layout

**Purpose.** A personal site for a search-relevance ML engineer. It has to do two jobs at once: read as a credible engineering portfolio, and demonstrate the craft rather than describe it.

**Mood.** Instrument, not poster. Warm paper, precise rules, tiny monospaced annotations, and one restrained signal color. Should feel like a well-set technical report that happens to be a website. Must not feel like a neon AI landing page, a glassmorphic startup hero, or a generic developer portfolio with gradient cards.

**Defining visual idea.** The hero is a split instrument panel: large editorial serif name on bone paper, with a working ranking readout on the right showing `q: vpn troubleshooting` and three scored results. Numbers are the ornament.

**Reference.** `assets/images/homepage-candidate-1.png` (selected from five generated candidates). Selection criteria: legible product expression, distinctive identity, clear hierarchy. It won because the serif/mono/hairline system reads as engineering authorship, the hero carries real evidence instead of adjectives, and every element stays readable. Rejected: candidate 2 (dark lime HUD — memorable but generic "AI tool"), candidate 3 (mesh gradient — insufficient text contrast), candidate 4 (outline-only — legibility collapse), candidate 5 (search-console homepage — strong, but its best idea is better used as the dedicated Rank Lab page, which this site has).

**Grid.** Max content width 1320px with 40px gutters (24px mobile). Hero is a 58/42 split with a hairline vertical rule; the stat strip is four equal cells divided by hairlines. Sections separated by 1px rules rather than shadow cards. Section padding: 96px desktop, 56px mobile.

**Hierarchy.** Name (display serif, ~clamp 64–112px) → positioning line (sans, 20–24px) → supporting paragraph (16px, max 52ch) → actions → evidence panel. Section headings are small mono uppercase labels with a hairline that runs to the right edge, never big centered titles.

**Density.** Generous vertical whitespace, dense horizontal detail. Lists and tables carry the content weight; whitespace carries the pacing.

**Breakpoints.** ≥1024: 58/42 hero, 3-column project grid, sticky section labels. 768–1023: single-column hero with the panel below the actions, 2-column grid. <768: stacked hero, panel full width, stat strip becomes 2×2, nav collapses to a menu button.

**Do / Don't.**
- Do keep every rule at exactly 1px and let color come from ink, paper, and one vermilion.
- Do use monospace only for labels, numbers, tags, and metadata.
- Don't use rounded cards, drop shadows, glass blur, or colored left borders.
- Don't add gradient text, glowing buttons, or a dark hero — the paper palette is the identity.
- Don't let the accent appear on body text or large surfaces; it marks numbers and active states only.

## Tokens

**Colors**
- `--paper` `#F4F0E8` page background.
- `--paper-raised` `#FBF8F1` panels, inputs.
- `--ink` `#14120F` primary text and solid buttons.
- `--ink-soft` `#5A5348` secondary text.
- `--ink-faint` `#8A8172` metadata and disabled text.
- `--rule` `#D8D0C2` all hairlines; `--rule-strong` `#B9AE9B` hover/active rules.
- `--signal` `#C64A22` vermilion: numerals, score bars, active tab underline, focus ring accent.
- `--signal-soft` `#F2DCD2` accent wash for selected chips.
- Status colors reuse `--signal` (alert) and a desaturated green `#3F6B4F` for "improved" deltas only.

**Typography**
- Display: `Instrument Serif`, serif fallback. Weights 400. Hero `clamp(3.75rem, 8vw, 7rem)` / 0.94 line height / -0.02em. Section titles 40px.
- Body: `Archivo`, sans-serif fallback. 400/500/600. Body 16px/1.65. Lead 20px/1.5. Labels 11px/1.4, 0.14em tracking, uppercase.
- Mono: `JetBrains Mono`, monospace fallback. 11–12px for metadata, 13px for scores, tabular numerals.

**Spacing & shapes**
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Radii: 0 for panels, rules, and images; 2px for inputs and buttons; 999px only for the small status dot. This is a square, ruled system.
- Buttons: 44px min height, 16px horizontal padding, 15px label.

**Elevation.** No shadows anywhere. Depth comes from hairline nesting and paper/raised contrast. Overlays (mobile menu, dialogs) use `--paper-raised` with a 1px `--rule` border and a solid ink scrim at 40% opacity.

## Shared Patterns & States

- **SiteNav** — hairline bottom rule; wordmark left, links right, square icon contact button. Active link gets a 1px vermilion underline offset 6px. Mobile: menu button with accessible name, opens a bordered full-width sheet.
- **HeroPanel** — bordered readout with mono header row, three ranked rows, score bar (3px), score numeral, priority stars. Rows reveal with a 450ms staggered bar fill; content is fully visible without motion.
- **ProjectRow / ProjectCard** — hairline-separated rows on `/work`, bordered cards in grids. Hover: background `--paper-raised`, rule `--rule-strong`, title underline. No transform scaling.
- **FilterChips** — mono uppercase, 1px border, square. Selected: ink background, paper text. Unselected hover: signal border.
- **MetricBar** — thin track with vermilion fill and a mono value at the end; used in Rank Lab.
- **States** — loading uses skeleton rules (no spinners); empty filter result shows a hairline box with a reset action; Rank Lab recomputes instantly and shows delta vs. baseline, including a neutral/negative state. Errors in Rank Lab input are described inline.
- **Motion.** 180ms `ease-out` for hover and 280ms for panel/section reveals; bar fills 450ms `cubic-bezier(.2,.7,.2,1)`. Respect `prefers-reduced-motion` by disabling transforms and bar transitions. Nothing fades in from `opacity: 0` on scroll.
- **Accessibility.** 44×44px minimum targets, visible focus ring (`2px --signal`, 2px offset), semantic landmarks and heading order, labelled icon buttons, visible labels for all controls, contrast ≥ 4.5:1 for body text (verified ink-on-paper).

## Media

Imagery is deliberately minimal: this is an evidence-led technical site, so data graphics and typography carry it rather than stock photography. The generated homepage reference is used for direction only, not embedded as an image. One generated abstract asset supports the Rank Lab context (a soft, paper-toned mesh/grid field used at low opacity behind the console header, never behind text). Everything else is CSS/SVG: score bars, career-arc rails, and hairline diagrams. No decorative gradients on text or buttons. Favicon and logos are out of scope.