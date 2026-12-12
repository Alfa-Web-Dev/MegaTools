# How to change the design

The design is split in three places, so one change never needs edits in 5,000 files.

| What you want to change | File |
|---|---|
| Colors, font, corner radius, shadow | `src/styles/tokens.css` |
| How buttons, cards, tiles, forms, tool box look | `src/styles/site.css` |
| Page layout (header, footer, home, tool page, category pages) | `src/templates/index.mjs` |
| Look of the calculator form and results (inside the tool box) | `.mt ...` rules at the end of `site.css` |
| Tool formula | `src/tools/<slug>/tool.js` |
| Tool text, FAQ, search words | `src/tools/<slug>/meta.json` |

After any change run `node build.mjs` (about 2 seconds for 6,000 tools) and every page is regenerated.

Rules that keep this easy:
1. Never write colors or inline styles inside a tool file or `meta.json`. Use the CSS variables from `tokens.css`.
2. Never copy layout HTML into a tool. The tool page template builds it.
3. Tool forms come from `src/core/ui.js`; change that file once to restyle all of them.

Scale checks (6,000 tools, test data): build 2.3 s, home page 12 KB, category page 16 KB (48 tools per page, paginated), search index loaded only when the search box is used.

## Typography (one font, one scale)
Font: **DM Sans** (SIL Open Font License), bundled in `src/assets/fonts/dm-sans.woff` (Latin subset, ~33 KB), so no Google request is needed.
All sizes/weights live in `src/styles/tokens.css`; never hard-code a font size in a component.

| Role | Token | Used for |
|---|---|---|
| Display | `--fs-display` | Home hero headline only |
| H1 | `--fs-h1` | Page title, exactly one per page |
| H2 | `--fs-h2` | Section titles ("About this tool", "How to use") |
| H3 | `--fs-h3` | Card / sub-section titles |
| Lead | `--fs-lead` | Intro line under a title |
| Body | `--fs-body` | Normal text |
| Small | `--fs-small` | Descriptions inside cards, breadcrumbs |
| Label | `--fs-label` | Kickers ("TOPIC"), badges, counts |

Weights: 400 body, 500 medium, 700 bold (card titles), 800 headings. To change the whole site's font, replace the .woff file and the `--font` token.

## Scroll animations
`src/core/reveal.js` holds one list, `RULES`: CSS selector -> animation (`up`, `down`, `left`, `right`, `blur`, `blur-up`, `zoom`, `cycle`, `alt`). To animate a new block, add one line there; no template change needed.
The look (distance, speed, blur) is in `site.css` under "Scroll animations". Animations are skipped for visitors with "reduce motion" on, and everything shows normally if JS fails (the head script removes `js-anim` after 4 s if reveal.js never ran).
