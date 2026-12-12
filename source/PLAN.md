# MegaTools rebuild plan

Goal: keep **all 5,540 tools** and their icons, but replace everything copied from the mirrored site (HTML, CSS, JS, text) with our own simple, editable code.

## Principles
- One tool = one folder: `src/tools/<slug>/{meta.json, tool.js}`; page `index.html` is generated per tool (own title, description, schema, FAQ) for SEO.
- Domain-agnostic: relative links only; base URL comes from one config value, so any domain or sub-path works.
- Shared code only in `src/core`, `src/styles`, `src/templates`.
- No third-party analytics/ad IDs from the mirrored site.
- Tool aliases (extra search names) live in `meta.json`.

## Status
- [x] `data/inventory.json`: all 5,540 tools (slug, name, description, categories, logo). 5,494 have a logo, 46 need one.
- [ ] Phase 1: build script + design system + 5 pilot tools
- [ ] Phase 2: port ~170 already-rewritten tools (mini-*.js) to the new format
- [ ] Phase 3: SEO templates, sitemap, Search Console
- [ ] Phase 4: remaining tools in batches, by family (converters first)
- [ ] Phase 5: PWA, Android (Capacitor), Chrome extension

## Open points
- Tool logos currently come from the mirrored site; replace with our own icons over time.
- Written content (descriptions, FAQs) must be original per tool before launch.
