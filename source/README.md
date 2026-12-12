# MegaTools source

The repository root is the **built website** (GitHub Pages serves it). All source lives here in `source/`.

| Folder / file | What it is |
|---|---|
| `src/tools/<slug>/` | One folder per tool you have rewritten: `meta.json` (name, text, aliases, categories) + `tool.js` (the calculator). |
| `src/templates/index.mjs` | All page HTML (header, footer, home, category, tool pages). |
| `src/styles/tokens.css`, `site.css` | Colors, fonts, sizes and components. See `DESIGN.md`. |
| `src/core/` | Small scripts (search, menu, scroll animations, calculator engine). |
| `data/inventory.json` | List of every tool (name, description, categories). |
| `legacy/` | Old tool code that runs the tools not rewritten yet. Delete a tool's entry here once its own `src/tools/<slug>/` exists. |
| `config.json` | Site name, featured tools, suggest-a-tool link, optional `siteUrl` (turns on sitemap and canonical links). |

## Daily commands
```
node source/publish.mjs     # build and write the site into the repo root
node source/serve.mjs       # preview source/dist on http://localhost:8080 (run node build.mjs inside source/ first)
```
Then `git add -A && git commit && git push`.
