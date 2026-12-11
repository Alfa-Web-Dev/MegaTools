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
