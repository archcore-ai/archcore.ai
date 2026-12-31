---
title: "Landing site messaging alignment with positioning"
status: accepted
---

## Rule

All user-facing copy on the landing site MUST align with the canonical strings held in the shared context. This document governs **how** those strings are applied here — which copy layers must change together, which invariants fail silently, and which page owns which fact. It covers **all pages** — `/`, `/plugin`, `/cli`, `/how-to-use`, `/privacy` — and all meta surfaces (OG cards, Twitter cards, Astro-generated HTML, shared layouts, the OG image generator).

**The strings themselves live in the global context and are not restated here:**

- `product/canonical-narrative` — the fixed strings, the message hierarchy, the terminology style, and the avoid-list.
- `product/surface-descriptors` — the resolved homepage slots (`<title>`, meta description, OG title and description, eyebrow, H1, hero subhead, supporting promise, CTAs) and the homepage section sequence.
- `product/two-discovery-categories` — the decision behind them.

Where a slot is listed in `product/surface-descriptors`, copy it. Do not compose a variant for this site.

**Site-local strings not covered globally:**

- **`/plugin` `<title>`:** "Archcore Plugin for AI agents".
- **`/cli` `<title>`:** "Archcore CLI".
- **`/how-to-use` `<title>`:** "How to use Archcore".
- **Works-with strip (under the home hero, spanning both columns):** "Claude Code · Cursor · Codex CLI · Copilot · Gemini CLI · any MCP agent", followed by the trust strip "Open source · Local-first". The leading "Works with" was cut on 2026-09-12: the sentence form ran two lines in the hero and the verb carried no information. Other surfaces that state the host list keep their own wording.
- **Short tagline (footer):** "Git-native context for AI coding agents."

The entry-point shorthand slot under the works-with strip is **empty as of 2026-08-27**. It held "Plugin = slash commands · CLI = one binary." until the hero tabs went, then "One install. On Claude Code, Cursor, Codex CLI, and Copilot the plugin comes with it." for one iteration. Both named the two parts on the one surface that had stopped distinguishing them, so the line was cut rather than reworded. The works-with strip and "Open source · Local-first" are the only lines under the install block now. Do not refill the slot with a sentence that names the plugin and the CLI as two things. Since 2026-10-23 the install column carries one link under the command, "Or install from your AI agent ↗" (the docs install page's own wording), to the per-host install section. The strip row carries no links: the GitHub link left it, because the header star button and the footer already link there.

**"Repo memory" is retired as of 2026-08-10.** It was the home and `/plugin` category term under `landing/home-title-category-keyword.adr.md`, now superseded by `product/two-discovery-categories`. The term survives only in `/learn/repo-memory/` and the two memory-cluster blog posts, where it names the topic the reader searched for and is never asserted as what Archcore is.

## Product surface (plugin v0.9.0, CLI v0.8.4)

Updated 2026-09-16 for plugin v0.9.0 and CLI v0.8.4 (first written 2026-08-07 for v0.7.0). The command set, the third stage of the loop, and the type selection were corrected on 2026-12-31 for archcore pull request 62, which was not released on that date (plugin [VERSION REQUIRED]; the latest release was v0.19.2). These counts and names are load-bearing — every surface that states them must match.

- **The plugin has THREE slash commands:** `/archcore:init`, `/archcore:plan`, `/archcore:review`. `/archcore:document` was removed on 2026-12-31. `/archcore:plan` opens a document: future work, or a present fact the request states (a decision already made, existing code to describe, a finished report, or one external material). `/archcore:review` closes what is open: it checks the branch against the documents, asks the verdict of each open `rfc` and each finished `rnd`, and closes finished plans and drafts. Source of truth: `plugin/README.md` in `archcore-ai/archcore`. The v0.6-era `context`, `capture`, `decide`, `audit`, and `help` commands were removed. `capture` and `decide` folded into `document`, which `plan` and the plain sentence replaced; `audit` folded into `review`; `context` became automatic; `help` was dropped.
- **The third step has no command.** Between `plan` and `review` the user says a plain sentence ("we decided to use X", "we have not chosen between A and B yet", "this limit comes from that vendor page") and the agent records the document. Copy MUST NOT show a slash command for this step.
- **The plugin ships no subagent.** The read-only `archcore-auditor` was removed on every host on 2026-12-31. Its coverage check is part of `/archcore:review`. Copy MUST NOT name an Archcore subagent or auditor.
- **The four steps are a loop, not a menu.** `init` makes the repo legible, `plan` scopes the work, a plain sentence with no command records what was settled, `review` reads the branch against both. Copy that presents them as four independent features loses the argument that makes the product cohere, and copy that presents them out of order breaks it outright.
- **Plain English is the primary interface, and the slash command is a shortcut.** The plugin's skills route on natural-language triggers ("Record the decision to use PostgreSQL", "Document the auth module", "Plan the auth redesign", "Review my branch"), and the same instruments are reachable over MCP from any agent. Copy MAY show a slash command as a shortcut; it MUST NOT present the command as the only way in.
- **Everyday context needs no command.** Hooks inject the applicable rules and specs when the agent edits a file, and each session opens with a recap of what is decided and in progress. Copy MUST NOT tell users to run a command to load context.
- **Commands take a mode as the first word, not a flag (plugin v0.9.0).** `/archcore:init refresh|domain <slug>` (settings `--depth`, `--scale`; `--mode` became `--scale`), `/archcore:plan sdd|sources|iso|research <topic>`, `/archcore:review drift|deep|closeout|experience`. The plugin README read on 2026-12-31 states that these mode words were retired on 2026-10-16 and are read as topic text; this bullet was corrected on that date only for the removed `document` command. The former flags `--drift`, `--deep`, `--refresh`, and `--domain=` are now read as topic text, so copy that shows them shows a command that no longer does what it says. One external material is filed in plain words, for example `/archcore:plan file <material> as evidence`. Source of truth: `plugins/archcore/commands/*.md` and `skills/*/SKILL.md` argument hints. The `/spec-driven-development/` pillar was corrected on 2026-09-16.
- **`/archcore:plan` computes its route** rather than running one fixed cascade. A small fix takes the null route and produces no documents; one capability gets a spec and a plan; a large initiative gets an umbrella PRD with one spec per capability. The modes `sdd` (default), `sources` (market research), `iso` (regulated work), and `research` (technical investigation) run a path directly. Source of truth: `plugins/archcore/skills/plan/SKILL.md`. Copy that calls `plan` a fixed idea → PRD → spec → plan cascade is describing v0.7.
- **MCP prompts no longer exist.** The `product_track` / `architecture_track` / `standard_track` / `sources_track` / `iso_track` prompt cascades were removed from the CLI in v0.7.0. The MCP surface is tool-only: 10 document tools.
- **Document-type count:** the product exposes **23** typed document types — 13 vision, 8 knowledge, 2 experience. The number is owned by `concepts/core-concepts` in the shared context, not here. `research` (vision) and `evidence` (knowledge) shipped in CLI and plugin v0.8.3 on 2026-09-07; `journey` (vision) and `scenario` (knowledge) shipped in CLI v0.8.4 and plugin v0.9.0 on 2026-09-16. The plugin produces them only on CLI ≥ 0.8.4. A `scenario` illustrates one existing spec with actor-subject flows and Given/When/Then examples; a `journey` is a user path that no spec covers yet; it needs no `prd`, and the agent writes it on any write path. **The situation selects the document type** on every write path, with or without a command: `rnd`, `evidence`, `journey`, `scenario`, and `prd` no longer wait for a request. `rfc` was already written unasked in v0.19.2; only the wording of its situation changed. Only `idea`, `research`, `task-type`, and `cpat` are written on request. Copy MUST NOT announce a type as deprecated, and copy SHOULD NOT promote `cpat` or `task-type`. A choice the owner has not made is an `rfc`, not a draft `adr`. A question that waits for a fact is a short `rnd` that ends in a recommendation. An `evidence` records one external material, and only when a claim falls if that material is wrong. Source of truth: `cli/internal/mcp/tools/create_document.go`. A `scenario` illustrates one linked `spec` when a user sees the behavior. It needs a covering `spec` and no code: the agent can write it at planning, or at review for behavior that runs and has no scenario yet (tool description since commit 6056833). Copy MUST NOT say that a `scenario` waits for code or belongs only to review. Every count mention on any surface says 23. Site copy said 19 until 2026-09-16; `docs.archcore.ai` still said 21 on that date, which is drift against shipped code. The standing rule applies — where docs and shipped code disagree, the landing follows the code.
- **Relation count:** **7** relation types — structural `related`, `implements`, `extends`, `depends_on`; evidential `supports`, `contradicts`; temporal `supersedes`. Source of truth: CLI `internal/sync/manifest.go`. A bullet that lists only the four structural relations reads as the full set; name all seven or say "including". The `git-native-context` and `spec-driven-development` pillars list all seven as of 2026-09-16.
- **`/archcore:review` ends in a verdict per finding:** `spec-wrong` (the document is stale), `code-wrong` (the code violates a decision), `ok`. Source of truth: `plugins/archcore/skills/review/SKILL.md`. The home loop section and the `index.html` loop paragraph both name the three tokens as of 2026-08-31, so a rename in that skill falsifies two surfaces at once.

## Install delivery

Added 2026-08-27 with `landing/home-install-single-path.adr.md`. These facts govern every install surface on the site.

- **The plugin never installs the CLI.** It invokes `archcore` from `PATH`. The plugin repository forbids a plugin-side CLI fetcher (`stack-and-tooling.rule.md` item 13). No surface may say or imply that installing the plugin delivers the CLI.
- **The platform installer installs supported plugins.** After placing the CLI binary, it calls `archcore plugin install` for Claude Code, Codex CLI, GitHub Copilot CLI, and OpenCode when their commands are on `PATH` (OpenCode since CLI v0.14.4). It skips plugin setup in CI or when `ARCHCORE_SKIP_PLUGIN_INSTALL` is nonzero. Cursor still uses its Plugins panel.
- **`archcore init` configures a project.** Its picker wires MCP and hooks for checked hosts and can install a plugin that is still missing. Under `--yes` without `--agent`, and in CI, `init` prints the per-host plugin commands and runs none.
- **CLI v0.8.0 added `archcore plugin install`, `update`, and `status`**, and `archcore update` refreshes the plugin on every host that already carries it.
- **The home page shows one install command**, `curl` or `irm`, and no Plugin / CLI tabs. `archcore init` is the later project setup step in `/how-to-use`. The per-host plugin retry lives behind one link to `https://docs.archcore.ai/start/install/#install-per-host` (`LINKS.docsInstallPerHost`). The anchor is on the install page; `guides/connect-your-agent/` has no `#install-per-host`, and the docs' own link there was broken on 2026-10-23.
- **`#install` is the anchor on every page that renders an install block**, because the shared star CTA links there from all of them.

## Writing style

The full writing profile lives in `AGENTS.md` at the repository root. It sets ISO 24495-1-inspired plain language for every reader-facing surface, an ASD-STE100-inspired controlled style for agent-facing files only, and a humanizer pass in the shipping language. This rule still outranks it: positioning beats style.

Two conventions this rule pins directly, because they touch the canonical phrases:

- **No em dashes in prose.** The `humanizer` skill treats the em dash as a hard constraint, and this site had 252 of them in the English catalog. Replace with a period, comma, colon, or parentheses. Two exceptions: the brand separator in a `<title>` or OG title (`Archcore — Spec-Driven Development & Context Engineering`), which is a typographic convention rather than a prose tell, and code comments, which no reader sees.

This is why the hero subhead uses the **comma variant** of the canonical expanded definition. `product/canonical-narrative` clause 17 defers to this policy; the wording is identical either way.
- **Russian keeps its grammatical dash.** `humanizer-ru` bans «—» outright, but Russian requires it for an omitted copula («Настройка MCP — рутина», «Один конфиг — все агенты»). Strip the dash only where it is calqued from English: appositives, parenthetical asides, and consequence clauses that a comma or «и» carries better. Stripping a grammatical dash produces broken Russian, which is worse than the pattern it removes.
- **Russian keeps the formal «вы» everywhere, including inside quoted prompts.** The loop stages quote sentences the reader says to an agent; those are still site copy, so they read «Зафиксируйте решение…», never «Зафиксируй».

The pinned secondary phrase and meta description changed punctuation on 2026-08-07 (em dash to comma) under this policy. The wording is identical; the claim did not move. Any surface repeating them must use the comma form.

**The `humanizer` bans reach the short strings too.** The 2026-08-31 rebuild drafted "No command, no paste, no reminder." (rule of three plus a tailing-negation fragment), "a verdict per finding, not a summary" (tailing negation), and "The work between them has none." (staccato reversal). All three were rewritten before translation. Russian dropped «а не просто X» in the same pass, which is a hard ban in `humanizer-ru`. Run the pass on new strings before extracting, not after: a rewritten English string orphans its Russian translation.

## One product, component guides

The owner reaffirmed the single-product framing on 2026-09-09. This replaces the earlier equal-entry-points wording and the permission to emphasize the plugin as a more polished experience.

1. Site copy MUST present Archcore as one product.
2. Site copy MUST describe the CLI and plugin as components of Archcore.
3. Site copy MUST NOT present the CLI and plugin as competing products or recommended alternatives.
4. Component introductions MUST explain the component's role in Archcore.
5. CLI copy MUST describe project setup and agent connections.
6. Plugin copy MUST describe skills that use the CLI and the same project documents.
7. Component pages MUST use descriptive headings instead of independent product slogans.
8. Component pages MUST NOT claim a more polished, primary, or fallback product experience.
9. Host-specific setup instructions MUST distinguish compatibility requirements from choosing a product.
10. The home page MUST retain one installation path in the hero.
11. The home page MUST NOT render Plugin / CLI comparison tabs or cards.
12. The walkthrough MUST retain one init → plan → as-you-go → review loop, whose third step has no command.
13. The shared header MUST omit component links.
14. The footer MUST retain links to both component guides.

The installation and walkthrough decisions remain in `landing/home-install-single-path.adr.md` and `landing/how-to-use-cases.adr.md`. The pages explain how the parts work together; the home page carries Archcore's category positioning.

## Copy hierarchy (home `/`)

The home H1 retains the category-led wording from `product/surface-descriptors`. The description uses @src/data/product-copy.ts. The two-level presentation below is a site-local override approved by the owner on 2026-09-09.

- **Hero H1 → product description**, in that order. The owner simplified the hero on 2026-09-09. The eyebrow and separate supporting-promise line are retired on the home page.
- **Meta title (`<title>`) / OG title / Twitter title / og:image:alt:** the same category-led string, so the SERP entry, the social card, and the image alt all agree
- **Meta description / OG description / Twitter description / SoftwareApplication JSON-LD description:** the homepage meta description; OG and Twitter may use the OG description variant
- **Works-with strip:** directly under the install block
- **OG image subtitle (`og-image.png`):** the hero subhead verbatim

### Page structure (`landing.tsx`)

Fixed by `landing/home-plain-language-rail.adr.md` (2026-09-12), which supersedes `landing/home-one-grid.adr.md` and, through it, `landing/home-loop-before-categories.adr.md`.

| # | Block | Component | Anchors |
|---|-------|-----------|---------|
| 1 | H1, two plain sentences, one install path | `hero-section` | `#top`, `#install` |
| 2 | What you get, three claims with their mechanism | `outcomes-section` | `#problem` |
| 3 | The example `.archcore/` directory | `documents-section` | `#git-native` |
| 4 | The four things you say: three skills and one plain sentence | `skills-section` | `#how-it-works` |
| 5 | Cross-agent support | `agents-section` | `#cross-agent` |
| 6 | FAQ | `faq-section` | `#faq` |
| 7 | Closing row | `star-cta-section` | none |

**The hero opens in plain language, and that is the point of this structure.** The H1 stays the category line. Under it, one sentence says what Archcore is with no term that needs a glossary, and a second says what changes because of it. The owner rejected two rebuilds that rearranged category vocabulary instead of replacing it, on the ground that the page did not say what the product was or what it gave him.

**The home hero no longer renders `productCopy.expanded`.** That descriptor is unchanged and still used by the pillar CTAs and `llms.txt`. The home hero is the one surface where a shared, category-led sentence cost the reader more than it bought. `tests/site.spec.ts` asserts the home hero's own sentence in both languages, and the `/cli` and `/plugin` heroes still assert their shared descriptors.

**Every claim keeps its mechanism beside it.** The outcomes section pairs each of the three claims with the document, the path, or the verdict that makes it true. A claim shipped without its mechanism is a slogan, and the owner reported exactly that reading twice.

**Every block uses `RailSection`**: the H2 in a 250 pixel left column, the content on the right, so a block fills the container without stretched prose. Sections do not invent their own layout. The rail collapses to a stack below 1024 pixels, because a 250 pixel rail at 768 left the prose about 410 pixels wide and made the page taller at 768 than at 640.

**One framed object on the page**, the example `.archcore/` directory with a decision record open. It is the fastest answer to "what is this", and the owner asked for it in two consecutive rounds.

**The demo recording is hidden**, at the owner's request on 2026-09-12. `public/demo.webm`, `public/demo.mp4`, and `public/demo-poster.jpg` stay in the repository and stay generated by `scripts/demo-export`. Restoring it is a content decision, not a cleanup.

**Neither category term is an H2 any more.** Spec-driven development and context engineering live in the H1, the meta title, the meta description, and as descriptive anchors in the agents section that point at the two pillar pages. `product/seo-information-architecture` gives the head queries to those pillars and this page the combined brand-plus-category query. This page's own ranking for the two category phrases is a measurable risk, accepted by the owner on 2026-09-12 and recorded in the ADR. Do not remove those two anchors.

**Harness engineering is not on the home page as of 2026-09-12.** The term and its link moved out with the section that carried them. `product/seo-information-architecture` names `/learn/harness-engineering/` as its owner, and the home page is not required to mention it. Do not reintroduce it without a decision.

**Three blocks were removed across the two rebuilds and must not come back without a new decision.** Before/After argued from a hypothetical session what the skills section now shows with real commands. The standalone context-engineering section was removed on the owner's instruction. The centred star card became a single closing row, also on request.

**The loop keeps its content contract** in this rule's "The loop: content contract" section. The home section renders `leaves`, one compressed line per stage; `/how-to-use` renders `result`. Both fields live in @src/content/how-to-use/cycle.tsx, and the three review verdict tokens live in the `leaves` of the review stage, so a rename in that skill is caught in one file.

**Type scale on this page:** 44 for the H1, 24 for an H2, 23 for the hero lede, 18 for the hero impact line, 16 for prose and claims, 15 for secondary prose, 14 for asides and links, 12 for captions. One size carries one leading. Check the rendered sizes after a change; nothing in the build enforces this.

**Grid and flex children carry `min-w-0`, and the install commands scroll rather than wrap.** Without `min-w-0` a no-wrap command widened the hero track past the viewport at 768 pixels, clipped by the section's `overflow-hidden` and invisible to every build check. Without the scroll, `break-all` split `install.sh` across two lines on a phone. Re-check both at 390 and 768 pixels after any hero change.

**Astro renders every home block directly from @src/components/pages/landing.tsx.** The generated HTML and hydrated page use the same component tree.
- **Section copy about documents:** Use "decisions, rules, plans, and guides" (not "experience")
- **Visible FAQ and FAQPage JSON-LD MUST use the same question and answer array.** @src/components/faq-list.tsx owns both representations.

## Structured data per route

1. Pages without a visible FAQ MUST NOT emit FAQPage markup.
2. Marketing FAQ components MUST pass their visible question and answer arrays to @src/components/faq-list.tsx.
3. Article layouts MUST generate visible FAQs and JSON-LD from the same collection frontmatter.
4. Metadata changes MUST preserve canonical URLs unless an explicit URL migration is approved.

@src/layouts/MarketingLayout.astro reads marketing metadata from @src/data/marketing-meta.json. @src/layouts/ListingLayout.astro emits CollectionPage; article layouts emit Article; pillar and recipe layouts emit WebPage. Sitemap generation lives in @src/pages/sitemap.xml.ts.

## Per-page heroes (`/plugin`, `/cli`, `/how-to-use`)

- **`/plugin` H1:** "Archcore Plugin for AI agents".
- **`/cli` H1:** "Archcore CLI".
- **`/how-to-use` H1:** "How to use Archcore". The introduction MUST use `howToDescription` from @src/data/product-copy.ts. The page MUST NOT repeat the H1 as a metadata label.
- **Component metadata titles MUST match the component H1s.** Category positioning belongs to Archcore on the home page; component pages explain their roles.
- **`/cli` `<title>`:** "Archcore CLI".

Per-page OG cards (`scripts/generate-og-image.mts` `VARIANTS`) must mirror these page H1s and subheads. The `/how-to-use` card may shorten the heading to name the loop. The route-meta config in `scripts/prerender-routes.mts` `ROUTES` must mirror the page's `usePageMeta` arguments, and each route's static `body.paragraphs` must state the same claims as the page's visible sections — that body is what non-JS crawlers read.

**The `/how-to-use` OG variant describes the init → plan → plain sentence → review loop.** The image MAY use the shortened heading in @scripts/generate-og-image.mts; its description MUST come from @src/data/product-copy.ts.

### The loop: content contract

Governed by `landing/how-to-use-cases.adr.md`. The loop appears twice: as the whole of `/how-to-use` (after the claim and the install pair) and as the home page's How-it-works slot, which is section 4 as of 2026-08-31. Both render `src/content/how-to-use/cycle.tsx`.

- **The four stages are `init` → `plan` → as you go → `review`, numbered, in that order.** They are a loop, so the order is not a preference. The third stage keeps the id `document`, because `/how-to-use/#document` is a published anchor.
- **Each stage shows the skill and the prompt together.** The slash command in mono at the top, the sentence under it on the code surface. One without the other misrepresents the product. The third stage has no skill: it shows the label "No command" in the same slot.
- **The list is vertical on every surface and every breakpoint.** A four-column grid wrapped each prompt to four or five lines and hid the sequence, which is the one thing the section exists to show.
- **Every prompt of a stage with a skill in `cycle.tsx` is lifted from the trigger phrases in the plugin's own skills** (`plugins/archcore/skills/*/SKILL.md`, "When to use"). A reader who copies one must get the stage the card describes. Check content changes against that file, never against another landing page. The sentences of the third stage follow the "As you go" section of the product README and the type list of `create_document`.
- **All four stages run on one running example** (rate limiting for a public API), so step 4 visibly reads the documents steps 2 and 3 wrote. A stage that switches subject turns the loop back into a feature list. The hero's example `.archcore/` directory lists the documents those stages leave, and the Git tile diffs one of them; keep all three on the same example.
- **Automatic context delivery is stated after the loop, not as a fifth stage.** Hooks bring the applicable spec and ADR to the agent between the four steps.
- **The home variant names the three review verdicts** (`spec-wrong`, `code-wrong`, `ok`) in its closing copy. The `/how-to-use` variant does not; it closes on the round-again claim instead.
- **This content states product behavior in more detail than any other landing surface**, so it is the first thing a release falsifies. On any change to the three skills, re-read their "When to use" sections against `cycle.tsx`. Since 2026-08-31 the section sits higher on the home page, so a stale claim here is more visible, not less. Checked against plugin v0.9.0 on 2026-09-16: all four prompts still route to their stage. Checked against archcore pull request 62 on 2026-12-31: the `init`, `plan`, and `review` prompts match their skills, and the third stage has no command.

**Host support has one source on the landing site.** The host matrix in `plugin-hosts-section.tsx` (`/plugin`) is the single place that states which hosts the plugin runs in, and the agent grid in `cli-agents-section.tsx` (`/cli`) is the single place that states which agents the CLI supports. FAQ answers, hero copy, the home cross-agent sentence, the loop intro, and prerender bodies may summarize them but must not contradict them, and a status change updates the landing block, the docs page, and the repo tagline together.

**CLI prerequisite restored on `/plugin`, 2026-09-09.** The owner requested an update and simplification of both product pages. The installation section now states that Archcore CLI must be on `PATH` and links to `/cli/#install` before the host tabs. This resolves the scoped exception accepted on 2026-08-27.

**Host matrix (checked 2026-09-09 against CLI wiring and plugin installation documentation; OpenCode rows checked 2026-10-27 against CLI v0.14.4 and `@archcore/opencode-plugin` 0.14.4):**

- **Plugin hosts (5):** Claude Code (production), Cursor 2.5+, Codex CLI 0.117+, GitHub Copilot CLI, OpenCode 1.18.34+ (all implemented).
- **OpenCode installs its plugin globally.** The user runs `opencode plugin add @archcore/opencode-plugin` on 2.x, `opencode plugin -g @archcore/opencode-plugin` on 1.x, or `archcore init --agent opencode`. Since CLI v0.14.4 the platform installer installs it when `opencode` is on `PATH`; the retry is `archcore plugin install --agent opencode`, and it needs no project. Its commands are `/archcore-init`, `/archcore-plan`, and `/archcore-review`.
- **CLI over MCP (8):** Claude Code, Cursor, Gemini CLI, GitHub Copilot, OpenCode, Codex CLI, Roo Code, Cline (manual setup).
- **CLI session hooks (6):** Claude Code, Cursor, Gemini CLI, Codex CLI, GitHub Copilot, OpenCode. The CLI writes no hook config for OpenCode: the Archcore plugin for OpenCode runs the hooks from JavaScript. Codex hook availability depends on the installed version and its hooks setting; the CLI wiring still disables hooks on Windows. Do not label hooks experimental across all Codex versions. Copilot has no pre-write context injection.
- **The home cross-agent tile states pre-edit delivery without promising it everywhere.** Copilot has no pre-write context injection, so any copy that promises the behaviour "on every agent" is wrong. The tile says it happens where the host supports hooks; leave the per-host truth to the two matrix sections.
- **GitHub Copilot CLI requires project setup after machine installation.** The platform installer adds its plugin when `copilot` is on `PATH`. `archcore init --agent copilot --project "$PWD"` is still required in each repository: the plugin ships no MCP server to Copilot, so a project that skips it has no document tools. Any surface showing the Copilot path must state both actions.
- **`docs.archcore.ai` caught up on 2026-08-10.** The earlier warning here (host matrix said Copilot was planned, removed commands still documented) no longer holds: docs state Copilot as implemented with both install steps and the `github/copilot-cli#4234` rationale, carry only the four commands, list all four `/archcore:plan` tracks, and say 19 document types. The standing rule is unchanged: **where docs and shipped code disagree, the landing follows the code** — and this time the drift ran the other way, with this rule missing the `research` track the docs already had.

## Compact product entry pages

The owner requested these changes on 2026-09-09. This section governs `/cli/` and `/plugin/`.

1. Product pages MUST NOT render the retired CLI-init or Cursor-plugin demonstration images.
2. Product pages MUST use the article structure of `/how-to-use/` through @src/components/guide-page-layout.tsx.
3. Product pages MUST render the shared Blog/Learn closing CTA after the article and FAQ.
4. Product pages MUST NOT repeat the closing CTA between explanatory sections.
5. The plugin installation section MUST state the CLI prerequisite before its host tabs.
6. The Codex tab MUST show both marketplace registration and plugin installation commands.
7. The Cursor tab MUST state the separate project MCP registration step.
8. The Copilot tab MUST retain both plugin installation and project initialization.
9. The plugin command list MUST retain the `init → plan → review` order.
10. The plugin command introduction MUST present natural-language requests as an available interface.
11. CLI setup copy MUST distinguish `archcore init` configuration from the plugin's `/archcore:init` repository analysis.
12. Migration copy MUST describe agent-assisted conversion of selected existing content.
13. Migration copy MUST NOT claim that CLI initialization automatically imports instruction files.
14. Repository examples MUST identify illustrative document paths as examples.
15. Repository examples MUST NOT place agent MCP configuration under `.archcore/`.
16. Host copy MUST distinguish MCP registration, session hooks, and pre-write context delivery.
17. GuidePageLayout MUST render one left-aligned H1 and introduction inside its article.
18. Product pages MUST place installation in the first article section.
19. Product pages MUST use the shared article typography and reading-column width.
20. Product pages MUST provide a localized outline linking to each main article section.
21. Product pages MUST NOT wrap article sections in landing-page SectionContainer components.
22. Product pages MUST NOT render a centered marketing hero.
23. Product pages MUST use LocalizedClosingCta from @src/components/closing-cta.tsx.
24. Product closing CTAs MUST retain the Blog/Learn copy and two same-tab links to `/how-to-use/`.

Implementation: @src/components/pages/cli.tsx, @src/components/pages/plugin.tsx, @src/components/sections/cli-pillars-section.tsx, @src/components/sections/plugin-pillars-section.tsx, @src/components/sections/plugin-hero-section.tsx, @src/components/sections/migration-section.tsx, and @src/styles/content.css.

Source checks: CLI repository `cmd/init.go` and `internal/wiring/hooks_effective.go`; documentation repository `src/content/docs/start/install.mdx` and `src/content/docs/guides/connect-your-agent.mdx` (the docs restructure moved the former `plugin/install`, `plugin/supported-hosts`, and `cli/agent-integrations` pages there). Check these sources again when install or host behavior changes.

## CTA vocabulary

- **Home install anchor:** `#install` is the only one. All home install CTAs scroll to the hero install block, which renders the real copyable commands. `#install-cli` and `#install-plugin` were removed on 2026-08-27 with the tabs they pre-selected; do not reintroduce a hash that selects a product. Never link install CTAs to external destinations.
- **Header:** Desktop and mobile navigation MUST follow the five-link order in @src/data/navigation.ts: How to use, Integrations, Docs, Blog, Learn. The header MUST retain the GitHub Star link, language selector, and Install action to `/how-to-use/`.
- **No surface renders a star count.** The header pill and the bottom CTA button showed one until 2026-08-27. `github_star_clicked.stars` still carries the build-time number for analytics, and nothing displays it. Do not put the count back on a button: it reads as a scoreboard on a project whose number is still small.
- **Star CTA row (bottom of home):** one row above a hairline. Sentence on the left, then the secondary link "Install now" → `#install`, then the primary action "Star on GitHub". It carries no repository links; both repositories stay in the footer. It was a centred card with an icon, a heading, a paragraph, and two repo links until 2026-09-12.
- **`/how-to-use` closing CTA:** The block MUST retain `.recipe-cta` presentation. Its heading MUST be "Explore Archcore on GitHub.". Its description MUST be "Browse the CLI and plugin repositories.". Its only anchor MUST read "View on GitHub →" and target `LINKS.org` from @src/lib/links.ts in a new tab. The closing block MUST NOT repeat installation or walkthrough actions.
- **Blog and Learn closing CTA:** Every article and listing MUST use the same closing component as `/integrations/superpowers/`, @src/components/ClosingCta.astro. Both links MUST target `/how-to-use/` in the current tab. This replaces the expanded-description article CTA. Listings retain their cross-links before the block.
- **Shared navigation and footer:** @src/data/navigation.ts MUST order header links as How to use, Integrations, Docs, Blog, Learn. The footer MUST omit the five-link reference row. Header and footer MUST share @src/components/SiteBrand.astro; the footer uses its compact variant.
- **Product guide closing CTAs:** `/plugin/` and `/cli/` MUST use the shared Blog/Learn CTA. Their local installation sections retain `#install`; the closing actions both target `/how-to-use/`.
- Never pair these with different verbs — each page must read consistently.

The `/plugin` page's Install section is a **4-tab** Radix Tabs widget: "Claude Code", "Cursor 2.5+", "Codex CLI 0.117+", "Copilot CLI". Copy for this widget stays host-specific and must not generalize across tabs.

## Content hub links

`/blog/` and `/learn/` are static Astro pages from the `content-site/` sub-build, not SPA routes. Link them with a full page load (`reload: true` in `site-nav.tsx`, plain `<a>` elsewhere) — never through React Router. Both must also appear in the crawler-visible navs: the `index.html` static fallback and `renderBody()` in `scripts/prerender-routes.mts`.

`/learn/` holds definitional reference pieces, `/blog/` holds dated guides and vendor changes. Keep that split in the intro copy of each index so the two hubs do not read as duplicates.

**Published articles state product facts too.** A release that changes the command set or the MCP surface can falsify an article — `blog/mcp-server-project-context.md` described the removed MCP prompts for a full release cycle. Sweep `src/content/` (blog, learn, pillars, integrations) on every release that changes the product surface. The pillars carry the document-type count, the relation list, and command examples; the 2026-09-16 sweep found all three stale there. A pillar text change also changes `scripts/fixtures/seo-baseline.json` (`articleBlocks`, and `dateModified` plus the visible "Updated" line when `updatedDate` moves), or `verify:build` fails.

**`/alternatives/` is empty and the home page now creates demand for it.** The spec-driven section carries a differentiation sentence as of 2026-08-31, and `landing/seo-content-backlog.doc.md` rates "spec kit alternative" and "openspec alternative" as high chance. The `/alternatives/` index stays deferred until it has one entry (`landing/seo-growth.plan.md` A8), but the gap is now load-bearing rather than optional.

## Rationale

Archcore is one product with a command-line tool and agent integrations. Independent slogans and comparisons made its component pages read as competing products. Simple names and role descriptions explain how the parts work together.

The home hero previously repeated its positioning in an eyebrow, H1, description, and promise. The H1 now supplies the category terms; the description explains the stored documents and access during coding. Removing the two surrounding lines reduces visual load while retaining the H1, metadata, structured data, and category sections. This preserves the site's existing SEO signals; it does not predict search rankings.

The home install block collapsed to one path on 2026-08-27 because the choice it offered had stopped being real and had never been safe. `archcore init` installs the plugin on every host the user checks, so the CLI path already delivered both; the Plugin tab, meanwhile, listed two marketplace commands and no CLI, and the plugin repository forbids fetching the CLI itself, so that tab shipped a path that fails on a clean machine. Two tabs asked the reader to compare two things before they knew what either was, and one of the two answers was wrong. The cross-agent cards went with them for the same reason: the page contradicted itself inside one scroll, offering one install above and two products to choose between below. The header followed, because it restated the split on every page of the site, including the ones written to retire it. The entry points did not merge, and neither did the pages. What moved is where the reader meets them: `/plugin` and `/cli` now, not the install step and not the header.

`/how-to-use` went the same way on the same day, and for a reason the install block had already proved. Its central mechanic was a Plugin / CLI toggle on four of five branches, so the page that was supposed to show what a week with Archcore looks like spent that week asking a question the rest of the site had stopped asking. Rebuilding it around plain-English prompts was not a simplification of the product story; it is what the product already does. The plugin's skills route on natural language, the CLI's tools reach the same instruments from any agent, and the slash command is a keystroke saver on four hosts.

The page then went through two more revisions the same day. From six independent jobs to a single loop: six cards showed the surface area and hid the argument, because nothing said that `review` reads what `plan` and `document` wrote, so the product looked like four unrelated conveniences instead of one cycle. Then the home page's abstract How-it-works section folded into the loop, because Capture → Connect → Apply → Evolve described the same four moves one screen from the concrete ones, and two passes at one mechanism read as two mechanisms. The abstract version's only advantage was brevity, bought by naming no command and producing no file. Its two surviving claims, no new service and context travelling through Git, are now the loop's closing line.

The home page reordered on 2026-08-31 for a defect the previous three revisions did not reach. Each of them fixed a section; none fixed the sequence. The page proved the problem early, with Before/After at slot 3, and then spent two full sections defining spec-driven development and context engineering before it ever showed the reader what they would type. A visitor said he could not tell what the tool would do for him, and the page structure is a sufficient explanation: the first concrete use sat six screens down. The fix was not to cut the category sections, which are the only category anchors on the highest-authority page, but to put the loop in front of them and turn them from definitions into mechanism. `product/seo-information-architecture` makes that safe: the pillar pages own the head queries, the home page owns the combined brand-plus-category query, and the terms it needs are in the title, the H1, both eyebrows, both H2s, and the body either way.

That order shipped and was read by the owner on 2026-09-12, who reported the defect it did not address: the page is too long for the job it does. Eight sections meant eight screens, and the answer to "what is this and what does it give me" arrived one claim at a time. Measured against the products a reader arrives from, the page was two to three times their length. It is now a two-column hero and one grid of four tiles, 823 words against 1081, and 3527 pixels against 7844. The claims did not change; the distance between them did. Before/After went because the loop tile makes the same argument with real commands, and the standalone context-engineering section went on the owner's instruction, with the term and its pillar link relocated to the cross-agent tile. `landing/home-one-grid.adr.md` records the trade and the ranking risk the owner accepted with it.

The hero tab order went plugin-first on 2026-08-11 and is superseded by the above. Ordering was never ranking, and neither is the removal.

The home H1 went category-led on 2026-08-10 under `product/two-discovery-categories`, which reverses the 2026-07-06 pain-first decision for the H1 slot specifically. That revision retained an eyebrow and supporting promise. Both were later removed by the owner on 2026-09-09; the current hero contract is the two-level structure above.

The home `<title>` no longer diverges from the home H1. Both are category-led, so SERP entry, social card, OG image, and page all state the same claim. That removes the exception `landing/home-title-category-keyword.adr.md` was written to sanction, and the ADR is superseded.

Host support and structured data get their own invariants because both failed silently: a stale host claim or an inherited FAQ block produces no build error, ships to production, and is only visible in the rendered HTML or a rich-results test. The command set now gets the same treatment: `/archcore:context` survived on the landing for a full release after it was deleted, because nothing in the build knows which commands exist. Install mechanics belong on that list too: "installing the plugin gets you both" shipped in the home FAQ and in the `index.html` FAQPage block, and "The CLI is auto-installed on first use" shipped in the `/how-to-use` walkthrough, while `/plugin`'s own FAQ said the opposite on the same site. Section parity joins the list as of 2026-08-31: Before/After rendered only in the SPA for three weeks, and no check anywhere noticed that the crawler-visible page was one section short.

## Examples

**Good (Hero):** H1 "Spec-Driven Development & Context Engineering for AI Coding Agents", followed by the expanded product description from @src/data/product-copy.ts.

**Good (home install block):** the platform install script, then the works-with strip. Project setup with `archcore init` belongs in the next-step guide.

**Good (a loop stage):** `/archcore:plan` in mono, then "Plan rate limiting for the public API." on the code surface, then the spec and the plan it produces.

**Good (the third stage):** the label "No command", then "We chose a token bucket in Redis over in-memory counters, because Redis is already our shared store." on the code surface, then the ADR the agent records.

**Good (component roles):** The CLI sets up Archcore and connects agents. The plugin adds skills that use the CLI and the same project documents.

**Bad:** Calling the plugin "the most polished experience" or presenting the component pages as two product choices.

**Good (context framing):** "Three slash commands, and the everyday context needs none of them."

**Good (a command with a mode):** `/archcore:review drift` looks for documents the code moved away from.

**Bad:** `/archcore:review --drift` — the flag form was removed in plugin v0.9.0 and is now read as topic text.

**Good (differentiation, in the spec-driven section):** "Methodology tools define a development process. Archcore keeps the resulting project knowledge alive, connected, versioned, and available to agents throughout implementation." — the competitive framing line from `product/surface-descriptors`. It states what Archcore does rather than what a named competitor fails to do, so a competitor's release cannot falsify it.

**Good (mechanism over definition):** the cross-agent tile stating that the documents constraining a file arrive before the agent edits it, where the host supports hooks, instead of a section that opens on five properties of engineered context.

**Bad:** "Turn your repository into structured, machine-readable context." — superseded primary phrase.

**Bad:** `<title>Archcore — repo memory for AI coding agents</title>` — superseded title; memory is retired as positioning on every surface, `<title>` included.

**Bad:** "Give Claude Code, Cursor, Codex & Copilot a brain for your codebase." — the superseded `/plugin` H1; "a brain for your codebase" is memory framing in a costume.

**Bad:** "Plugin (recommended)" — recommendation labels are retired; frame by the user's agent instead.

**Bad:** "The Plugin is the recommended runtime for Claude Code, Cursor, and Codex CLI" — same violation, in the prerendered `/how-to-use` body; shipped for months because nobody reads the static bodies.

**Bad:** "CLI is the main product; plugin is a nice-to-have". The CLI and plugin are components of one product.

**Bad:** A Plugin / CLI tab pair, a Plugin card beside a CLI card, a per-step Plugin / CLI toggle, or "Plugin" and "CLI" as header nav items. The home page installs one thing, the loop teaches one thing, and the header states one product.

**Bad:** "Capture → Connect → Apply → Evolve" as a section of its own. It names the same four moves as the loop without naming a command or a file, and having both makes one mechanism look like two.

**Bad:** The loop stages in a multi-column grid. Four columns wrap every prompt to five lines and lose the sequence, which is the whole claim.

**Bad:** Presenting the four steps as a feature grid with no order — they are `init` → `plan` → a plain sentence → `review`, and `review` reads what the two before it wrote.

**Bad:** `/archcore:document` on any surface. The command was removed on 2026-12-31, and a reader who copies it fails.

**Bad:** "The `archcore-auditor` subagent checks coverage." The plugin ships no subagent; `/archcore:review` runs that check.

**Bad:** "More than a spec workflow" as a section heading. "Workflow" is banned in positioning copy by `product/messaging-and-voice`, and the differentiation is one sentence inside the spec-driven section, not a ninth section.

**Bad:** Restoring the standalone category sections to match `product/surface-descriptors`. The deviation is deliberate and recorded; reconcile by reading `landing/home-one-grid.adr.md`, not by reverting.

**Bad:** A second `.archcore/` directory listing in the grid. The hero shows the tree; the Git tile shows a rule changing through a pull request, which a listing cannot show.

**Bad:** An eyebrow above a grid tile. The tile H2 carries the term, and a label above every tile restores the templated rhythm the grid removed.

**Bad:** A home section that renders only in the SPA. `index.html` carries the same H2s in the same order, and nothing in the build enforces it.

**Bad:** "Pick a path: install, quick start, capture existing code, or use a decision." — the retired walkthrough's own CTA copy, which outlived the walkthrough by one commit.

**Bad:** "The plugin runs on the CLI under the hood, so installing the plugin gets you both." — shipped in `faq-section.tsx` and the `index.html` FAQPage block. The plugin never installs the CLI.

**Bad:** "The CLI is auto-installed on first use if it's not already on PATH." — shipped in the `/how-to-use` Claude Code install step. The plugin repository forbids a plugin-side CLI fetcher.

**Bad:** Describing `/archcore:plan` as a fixed idea → PRD → spec → plan cascade — that is v0.7. The route is computed, and a small fix produces no documents at all.

**Bad:** `/archcore:standard` in the prerendered `/plugin` body — a command that does not exist in the four; the static bodies count as copy and must be reviewed like copy.

**Bad:** "Run `/archcore:context` before editing" — the command was deleted in v0.7.0 and context injection is automatic. Same for `capture`, `decide`, `audit`, `help`.

**Bad:** "GitHub Copilot is on the roadmap" — shipped in v0.7.0.

**Bad:** "Archcore turns your repository into structured, machine-readable context" restored by the `/teams/getting-started` cleanup effect — the superseded primary phrase shipped there, in a code path that only runs when the visitor navigates away, until 2026-08-07. Meta written imperatively in a `useEffect` is copy, and it drifts where nobody looks.

**Bad:** Showing only `copilot plugin install …` for Copilot — without `archcore init --agent copilot` the user gets a plugin with no document tools.

**Bad:** `/privacy/` serving the home page's FAQPage JSON-LD — structured data must describe the page it is on.

**Bad:** "Install Plugin" CTA linking to `https://github.com/archcore-ai/archcore-plugin` — forces a context switch; the page has the commands.

## Shared product descriptions

1. Repeated product definitions and expanded descriptions MUST use @src/data/product-copy.ts.
2. React components MUST translate the shared message descriptors through Lingui.
3. Astro layouts and Node scripts MUST read the English message from the same descriptors.
4. Authors MUST preserve the existing descriptor IDs when editing their messages.
5. Blog and Learn closing CTAs MUST use @src/components/ClosingCta.astro, including article and listing pages.
6. Pillar CTAs MUST use the same expanded description as the home hero.
7. Integration descriptions MAY state Archcore's contribution to the named pair without replacing the product definition.
8. Host summaries MUST distinguish MCP access from automatic hook delivery.
9. Copy MUST NOT promise pre-write injection to every MCP-aware agent.
10. Copy MUST describe recording a decision as the agent's response to a sentence the user says, with or without a command.
11. Copy MUST NOT promise that Archcore automatically records every decision.
12. Shipping copy MUST NOT make an unqualified "No telemetry" claim.
13. Analytics descriptions MUST distinguish local project-document storage from installation, update, and website analytics.
14. Analytics details and opt-out instructions MUST remain consistent with @src/components/pages/privacy.tsx.
15. References to the how-to page MUST describe the init → plan → as-you-go → review loop.

The owner approved these corrections after the site-wide messaging audit on 2026-09-09. The trust strip now says "Open source · Local-first". This replaces its former telemetry claim. The article CTA no longer promises automatic pre-edit delivery to every host. The CLI hero, metadata, and OG image use one description. The plugin's generic description states project-context availability; host-specific sections describe automatic delivery.

### Home hero simplicity

1. @src/components/sections/hero-section.tsx MUST render one H1, then two paragraphs beside the install block: one naming what Archcore is in plain language, one naming what changes for the reader.
2. The home H1 MUST retain "Spec-Driven Development", "Context Engineering", and "AI Coding Agents".
3. The description MUST be the home hero's own plain sentence. It stopped using productCopy.expanded on 2026-09-12; see `landing/home-plain-language-rail.adr.md`.
4. The home hero MUST NOT render a separate eyebrow or supporting-promise paragraph.
5. Presentation-only hero edits MUST preserve home metadata, structured data, category headings, and installation actions.

## Enforcement

The Astro migration removed the hand-written crawler bodies and the second content build. Historical references to index.html and prerender-routes.mts above describe former failure cases; use the source map below for current changes.

1. Copy edits MUST preserve the pinned positioning and section order in this rule.
2. Marketing metadata edits MUST use the description selected by @src/data/marketing-meta.json from @src/data/product-copy.ts in both the Astro layout and localized page metadata.
3. Navigation edits MUST update @src/data/navigation.ts, which supplies the shared Astro header and footer.
4. FAQ edits MUST retain one source for visible answers and structured data.
5. Command and host claims MUST remain consistent across @src/components/sections/, @src/content/how-to-use/, and @src/content/.
6. OG copy edits MUST update the matching variant in @scripts/generate-og-image.mts.
7. English copy edits MUST receive the humanizer pass before extraction.
8. Russian translations MUST preserve the English claims and formal address.
9. Validation MUST include i18n extraction, translation, compilation, the full build, and browser checks against dist/.
10. Migration baseline updates MUST correspond to an intentional content or SEO change.

@scripts/verify-build.mts compares existing URL metadata and article content with @scripts/fixtures/seo-baseline.json. @tests/site.spec.ts checks rendered routes, localization, installation, and native navigation. Review @public/og-image*.png when its source copy changes.

The component-title revision intentionally updates only the `/cli/` and `/plugin/` titles, H1s, and descriptions in @scripts/fixtures/seo-baseline.json. Their OG variants mirror the new titles and role descriptions. The home metadata and heading baseline are unchanged by the hero simplification.
