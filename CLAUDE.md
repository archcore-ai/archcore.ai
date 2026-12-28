# CLAUDE.md

Read and follow `AGENTS.md` before writing or editing any text that a reader or a crawler will see: landing copy, blog and learn articles, integration pages, FAQ answers, meta descriptions, OG text, Russian translations, Archcore documents, and agent instructions.

The writing policy in `AGENTS.md` uses:

- ISO 24495-1-inspired plain-language principles for every reader-facing surface;
- an ASD-STE100-inspired controlled style only for agent-facing text (`.archcore/**`, `AGENTS.md`, `CLAUDE.md`, `.claude/**`);
- a humanizer pass in the shipping language, through the `humanizer` and `humanizer-ru` skills.

Do not claim formal ISO 24495-1 or ASD-STE100 compliance.

Do not apply the controlled style to marketing copy or articles. Those texts need a voice, and the controlled style removes it.

## Positioning comes first

`.archcore/messaging-alignment.rule.md` outranks every style rule in `AGENTS.md`.

It pins the hero H1, the meta title, the tagline, the works-with strip, the command and host matrix, and the entry-point framing. Those are positioning decisions. Do not edit one for readability. If a pinned phrase reads badly, propose a replacement and let the user decide.

## Search Priority

When researching conventions, decisions, or prior copy in this project, search `.archcore/` documents first (`list_documents` → `search_documents` → `get_document`) before grepping the codebase.

Read `messaging-alignment.rule.md` before any copy change. It is the canonical source for what the site claims, and it records the claims that have gone stale before.

## Archcore Operations

Use Archcore MCP tools for all `.archcore/` document operations.

- Create documents with `create_document`.
- Update documents with `update_document`.
- Remove documents with `remove_document`.
- Read documents with `list_documents`, `search_documents`, and `get_document`.
- Manage document relations with `add_relation`, `remove_relation`, and `list_relations`.

Do not use direct file-writing tools to modify `.archcore/` documents. A `PreToolUse` guard blocks those writes.

## Managed Blocks

Do not edit content inside an Archcore-managed block. Archcore delimits a managed block with a start marker and an end marker, each an HTML comment that names the block (`archcore:start`, `archcore:end`).

Keep repository-specific instructions outside the managed block.

## Build and Test Commands

```bash
# Type check and lint
npm run check

# Development server
npm run dev

# Extract new strings, then compile catalogs
npm run i18n:extract
npm run i18n:compile

# Full production build (prebuild runs i18n:compile, og:generate, stars:fetch;
# then check, astro build, verify:build)
npm run build
```

Inspect the built output under `dist/`, not the dev server. Per-route static HTML, per-route JSON-LD, OG images, and the generated route checks exist only after a build.

## Architecture

One static Astro site. A single `astro.config.mjs` build produces every route in `dist/`, deployed to GitHub Pages. Marketing pages are React islands; articles, pillars, and integration pages are Astro templates. See `.archcore/landing/single-astro-site.adr.md` and `.archcore/landing-tech-stack.doc.md`.

- `src/pages/` — every route: home, `/plugin/`, `/cli/`, `/how-to-use/`, `/privacy/`, `/blog/`, `/learn/`, `/alternatives/`, `/integrations/`, the root pillars, the sitemap, and the OG image route.
- `src/components/sections/` — page sections. Most user-facing copy lives here.
- `src/components/pages/` — the React page bodies, each hydrated by a `*-island.tsx` wrapper.
- `src/content/` — the Astro collections (`blog`, `learn`, `alternatives`, `pillars`, `integrations`), defined in `src/content.config.ts`.
- `src/recipes/` — upstream integration instruction files, imported verbatim and digest-checked.
- `src/layouts/` — `SiteLayout` plus the per-genre layouts (marketing, article, pillar, listing, catalog, recipe).
- `src/locales/` — Lingui catalogs for English and Russian.
- `scripts/generate-og-image.mts` — renders the marketing OG images at build time; `src/pages/og/[...slug].png.ts` renders the article ones.
- `scripts/verify-build.mts` — checks `dist/` against `scripts/fixtures/seo-baseline.json`.
- `.archcore/` — this repository's decisions, rules, and plans.

`content-site/` is an untracked leftover of the old sub-build. Nothing reads it.

### Copy is duplicated by design

The same claim appears in the component, the route's entry in `src/data/marketing-meta.json`, the OG variant, and sometimes an article. Crawlers without JavaScript and social scrapers read the static HTML Astro writes, so each layer has to carry the claim on its own.

Nothing in the build detects a contradiction between layers. `AGENTS.md` §"Copy lives in more than one file" and `messaging-alignment.rule.md` §Enforcement list every layer to update together.

### Internationalization

User-facing strings use Lingui: `<Trans>` for JSX and `` msg`…` `` for string props. After editing strings, run `npm run i18n:extract`, fill the empty `msgstr` entries in `src/locales/ru/messages.po`, then run `npm run i18n:compile`.

Russian uses the formal «вы» throughout. See `AGENTS.md` §"Humanizer pass" for the Russian rules and `.archcore/i18n-workflow.guide.md` for the full procedure.

<!-- archcore:start --> managed by `archcore init`, block v4 — edit outside these markers
## Archcore — project context for this repo

`.archcore/` holds this project's recorded context as typed Markdown files,
`<slug>.<type>.md`, in three categories: knowledge (decisions, rules, contracts,
reference), vision (requirements, plans, research), and experience (lessons from
past work). `list_documents` filters by `category` and `types`.

Before you change, test, or explain code here, call `search_documents` with `for_path` set to the file, and read the rules, decisions, and specs it returns with `get_document`. Accepted rules and decisions bind the change. Without the Archcore MCP tools, read `.archcore/` as Markdown: the `*.rule.md` files first, then grep `.archcore/` for the file name.

1. Once per session, before the first code edit, call `list_documents` with
   `types: ["rule", "cpat"]` and `status: "accepted"`, and read every rule that
   applies to the code you will write. A rule that names no path reaches you this way.
2. Before you state how this system behaves, search the topic. Cite the document,
   or say that none exists.
3. If the task would break an accepted rule or decision that the user did not ask to
   change, ask the user before you edit.
4. If a search is empty, read `near_misses` and retry with fewer words before you
   conclude that no document exists.
5. When the user settles a choice ("we'll use X", "from now on Y") or gives a reason or a
   limit the code cannot show, record it in the document that owns the subject, or, if
   later work must follow it, in a new one. A reversed decision gets a new document that
   supersedes the old one, whose status stays.
6. When the change the user ordered makes part of a document wrong, accepted or not,
   correct that part with `update_document` in the same task and keep the status. If the
   user did not order the new behavior, fix the code, not the document.
7. Do steps 5 and 6 without asking or offering: the user's order covers them. Name each
   document you wrote in one line of your reply.

If the Archcore MCP tools are missing or fail to connect, tell the user once, then
take the file route above. Do not write `.archcore/` files by hand.

A `.archcore/` may also declare **global sources** — shared, org-wide context.
`list_documents` / `search_documents` surface them alongside local docs, tagged
`source_kind: "global"` with a `source_root`. Treat them as defaults a local doc
can override. A change to a source reaches every project that declares it: make
one only when the user asks, with `project` set to its `source_root`.

Skip these steps only for turns this repo would have no opinion on: syntax
trivia, throwaway snippets, pure mechanics.
<!-- archcore:end -->
