---
name: field-manual
description: "Research the internet and build a production-grade interactive HTML field manual on any technical topic. Use this skill when the user asks to 'build a field manual on X', 'create a learning playbook for X', 'research and build a guide on X', 'find the best resources to learn X', 'zero to hero on X', 'internet-researched guide to X', or 'comprehensive curated resource guide for X'. This skill researches official documentation, GitHub repos, YouTube tutorials, blog posts, and papers/RFCs in parallel, then synthesizes them into a directory-based, self-contained interactive HTML field manual with real external resources embedded throughout. Output is a directory opened directly in the browser. DO NOT use this skill for codebase walkthroughs or quick single-topic explanations — this skill is for comprehensive, research-backed learning field manuals."
---

# Field Manual

Build a production-grade interactive field manual on any technical topic.
The skill researches real internet resources, synthesizes them with generated teaching content,
and embeds curated external resources inline throughout a beautiful dark-themed HTML field manual.

## Output

A **directory** opened directly in the browser:

```
playbook-[topic]/
  styles.css               
  main.js                  
  _base.html               ← customized: title + sidebar links
  _footer.html             
  build.sh                 
  scoped-topic.json        ← Phase 0 output
  resource-registry.json   ← deduplication ledger (merged from per-section files)
  briefs/
    00-scope.md
    01-[slug].md
    ...
  sections/
    01-[slug].html
    ...
  index.html               ← assembled by build.sh
```

---

## Phase 0: Topic Scoping (1 agent, runs first)

Read `references/topic-scoping.md` before this phase.

The agent:
1. Checks if the topic is too broad or too narrow (see topic-scoping.md rules)
2. Determines routing: `simple` (4 sections), `standard` (5–7), or `deep` (8)
3. Identifies which resource types matter most for this topic
4. Writes `playbook-[topic]/scoped-topic.json`

If the topic is too broad, STOP and ask the user to select a sub-topic before continuing.

---

## Phase 1: Curriculum Architect (1 agent, sequential)

Runs after Phase 0 scoping is confirmed. The agent:
1. Reads `playbook-[topic]/scoped-topic.json`
2. Designs 4–8 sections based on routing, following the standard progression:
   - Section 1: Prerequisites & Context
   - Section 2: Mental Model
   - Section 3: Core Concepts
   - Section 4: Architecture Deep Dive
   - Section 5: Internals
   - Section 6: Production Patterns
   - Section 7: Hands-On
   - Section 8: Reference & Interview (always present — holds Master Resource Shelf)
   (Simple routing merges sections 2+3 and 4+5, drops 6+7)
3. For each section, writes:
   - Title and 2–4 learning objectives
   - Typed search queries per source type (using resource_type_priority from scoped-topic.json)
4. Creates `playbook-[topic]/briefs/00-scope.md` (curriculum overview)
5. Creates stub brief files `playbook-[topic]/briefs/0N-[slug].md` with status: DRAFT
6. Creates empty `playbook-[topic]/resource-registry.json` (will be merged in Phase 2.5)

**Setup (copy reference files):**
Read + Write (verbatim) these files from `references/` to `playbook-[topic]/`:
- `styles.css`, `main.js`, `_footer.html`, `build.sh`

---

## Phase 2: Parallel Research Agents (1 per section, concurrent)

Dispatch one agent per section from the curriculum. Each agent receives ONLY:
- Its stub brief file (`briefs/0N-[slug].md`)
- `references/research-quality-signals.md`
- `references/section-brief-schema.md`

Each agent:
1. Executes 4–6 web searches using its typed queries
2. Evaluates resources against quality signals from research-quality-signals.md
3. Records findings in its brief under `## Research Findings` (following section-brief-schema.md)
4. Writes its own `playbook-[topic]/resource-registry-0N.json` (per-section, avoids write conflicts)
5. Sets brief status to `DRAFT` (not READY — Phase 2.5 sets READY)

**Do not dispatch writing agents yet.** All briefs must be READY before Phase 3 begins.

---

## Phase 2.5: Research Review Gate (main context)

After all Phase 2 agents complete:

1. **Coverage check**: Read each brief. Any section with fewer than 2 quality resources?
   → Re-dispatch that research agent with adjusted queries and `section-brief-schema.md` attached.
   Any brief missing required schema fields?
   → Re-dispatch that research agent with the brief and schema attached.

2. **Deduplication**: Merge all `resource-registry-0N.json` files into `resource-registry.json`.
   For each duplicate URL: assign it to the single most relevant section's resource shelf.
   Remove duplicates from all other sections' briefs.

3. **Freshness**: Resources older than 3 years in core-concept or internals sections get noted.
   Resources older than 5 years are removed unless seminal (see research-quality-signals.md).

4. **Finalize**: Set each brief's `status: DRAFT` → `status: READY`.
   All briefs must be READY before Phase 3 begins.

---

## Phase 3: Parallel Writing Agents (1 per section, concurrent)

Dispatch one agent per section. Each agent receives ONLY:
- Its `READY` brief
- ONLY the reference file sections listed in `## Reference File Sections Needed` from the brief
  (e.g., `references/interactive-elements.md §2, §4` — not the entire file)

Each agent:
1. Reads the brief and reference file sections
2. Writes `playbook-[topic]/sections/0N-[slug].html`
   - Contains ONLY the `<section class="section" id="section-N">` block
   - NO `<html>`, `<head>`, `<body>`, `<script>`, or `<style>` tags
3. Embeds resources using patterns from `references/resource-patterns.md`:
   - Concept Anchor Cards after introducing major concepts
   - One YouTube Segment Callout per section (if a suitable video was found)
   - GitHub Spotlights for implementation examples
4. Writes the Section Resource Shelf at the end (before quiz)
5. Writes the quiz (3–5 questions testing application, not recall)
6. Follows all rules in `references/content-philosophy.md`

---

## Phase 3.5: Consistency Pass (main context)

After all Phase 3 agents complete, scan all section files for:

1. **Terminology**: Same terms used for the same concepts across sections?
2. **Cross-references**: Any "as covered in section N" resolved correctly?
3. **Sidebar links**: Count sections — does it match the expected section count from Phase 0?
4. **Tone**: No dramatic style shift between adjacent sections?

Light edits only (up to 3 sentence-level changes per section in main context).
If a section needs more, re-dispatch its Phase 3 agent with a specific diff note.

---

## Phase 4: Assembly + Validation

**Step 1: Customize _base.html**

Read `references/_base.html`. Write to `playbook-[topic]/_base.html` with two substitutions:
1. Both instances of `PLAYBOOK_TITLE` → the actual playbook title
2. `SIDEBAR_LINKS` → one `<button>` per section:
   ```html
   <button class="sidebar-link" data-index="0">
     <span class="sidebar-link-num">01</span>
     <span class="sidebar-link-text">SECTION_1_TITLE</span>
   </button>
   ```

**Step 2: Assemble**

```bash
cd playbook-[topic] && bash build.sh
```

**Step 3: Validate**

- HTML renders without console errors (open browser DevTools)
- Sidebar highlights active section on scroll
- Progress bar advances on scroll
- Resource links spot-check: open 5–10 links, verify live
- Quiz interactions work (select, check, reset)
- Collapsible sections open/close

**Step 4: Open**

Open `playbook-[topic]/index.html` in the browser and present to the user.

---

## Quality Checklist

Before declaring the playbook complete:

- [ ] All sections present per routing decision
- [ ] Every section has ≥ 2 quality resources in its shelf
- [ ] No paywalled or deprecated resources without proper badges
- [ ] YouTube callouts include exact timestamps
- [ ] GitHub spotlights include star count + year
- [ ] Minimum 3 custom SVG diagrams across the playbook
- [ ] Sidebar navigation highlights active section on scroll
- [ ] No terminology inconsistency across sections
- [ ] HTML renders without console errors
- [ ] 5–10 resource links spot-checked as live
- [ ] Master resource shelf in final section has 10–15 curated entries
- [ ] Quiz present in every section

---

## Design System Summary

Visual aesthetic: **Technical Field Manual** — dark slate background, amber accents for resources,
indigo for code and diagrams. Premium, authoritative, typographically precise.

- Background: `#0d0f14` (deep slate)
- Primary accent: `#f59e0b` (amber) — resource cards, active nav, section numbers
- Secondary accent: `#6366f1` (indigo) — code blocks, SVG flow arrows
- Headings: Syne 800 weight
- Body: DM Sans 0.95rem
- Resource cards: Space Grotesk
- Code: JetBrains Mono

Resource cards always use `--bg-resource` (`#1a1710`) with amber left border — visually separates
curated external content from generated teaching content at a glance.

---
