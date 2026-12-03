---
"@caffeinebounce/shared-utils": minor
---

Add a `@caffeinebounce/shared-utils/docs-search` entrypoint that searches and reads a docs site through the files Fumadocs publishes for AI tools: `llms.txt` and one markdown file per page. It ranks page sections with BM25, matches word forms, lists the page tree for one top-level folder, and resolves a page from a path, slug, full link or markdown address. A `base` option covers sites whose pages live under a route such as `/docs`.

It has no runtime dependencies and uses no file system or network. `loadDocs` reads through a function the caller supplies, so the same code runs in Node and in a Cloudflare Worker. Factory Docs and TCC Docs use it for their docs connectors.
