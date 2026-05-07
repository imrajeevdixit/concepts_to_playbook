# Zero-to-Hero Playbook

A Claude Code skill that researches the internet on any technical topic and produces a production-grade interactive HTML learning playbook.

Name a topic. Get back a beautiful, dark-themed playbook with curated YouTube tutorials, GitHub repos, official docs, blog posts, and papers/RFCs embedded inline — alongside generated teaching content, custom SVG diagrams, and quizzes that test application, not recall.

## Who is this for?

**Technical practitioners** — developers, architects, and engineers who want to go from zero to hero on a topic without spending hours hunting through Google results, evaluating outdated tutorials, or piecing together fragmented documentation.

You know what you want to learn (Kafka, RAG architecture, eBPF, asyncio, OAuth, distributed consensus — pick anything). You don't want to read another generic LLM-generated explainer that hallucinates citations or skips the production gotchas. You want **the real resources** — the canonical docs, the GitHub repos worth studying, the YouTube segments worth watching with timestamps — embedded in a structured curriculum.

**Your goals:**
- Build a complete mental model of a technical topic, fast
- Find authoritative resources without wading through SEO sludge
- Get a learning path that goes from prerequisites → architecture → internals → production patterns → interview-ready reference
- Have one place to come back to when you need to refresh on the topic

## What the playbook looks like

The output is a **directory** containing pre-built `styles.css`, `main.js`, per-section HTML files, and an assembled `index.html` — open it directly in the browser. No setup, no dependencies beyond Google Fonts.

Each playbook includes:

- **4–8 sections** following a standard arc: Prerequisites → Mental Model → Core Concepts → Architecture → Internals → Production Patterns → Hands-On → Reference & Interview
- **Curated external resources embedded inline** — Concept Anchor Cards (official docs), YouTube Segment Callouts (with exact timestamps), GitHub Spotlights (with star count + year)
- **Section Resource Shelves** ranked Official → GitHub → Video → Blog
- **Custom SVG diagrams** — high-level architecture, sequence diagrams, data flow walkthroughs (minimum 3 per playbook)
- **Application-focused quizzes** in every section
- **Master Resource Shelf** in the final section — top 10–15 resources curated across the entire topic
- **Sticky sidebar navigator** with progress tracking and active-section highlight
- **Dark "Technical Field Manual" aesthetic** — deep slate background, amber accents for resources, indigo for code and diagrams

## How it works

The skill runs a five-phase research pipeline:

1. **Topic Scoping** — Confirms the topic isn't too broad or too narrow. Routes to `simple` (4 sections), `standard` (5–7), or `deep` (8) complexity. Identifies which resource types matter most for this topic.
2. **Curriculum Architect** — Designs sections with typed search queries (official docs, YouTube tutorials, GitHub examples, blog explainers, RFCs/papers).
3. **Parallel Research** — One agent per section runs 4–6 web searches in parallel, evaluates resources against quality signals, records findings in structured briefs.
4. **Research Review Gate** — Coverage check, deduplication across sections, freshness flagging.
5. **Parallel Writing + Assembly** — One agent per section writes its HTML using only its brief and the specific reference file sections needed. Build script assembles everything into `index.html`.

The directory-based output is intentional: separating CSS/JS from content means agents never regenerate boilerplate, each section is written independently (keeping output size small and quality high), and the assembled `index.html` works offline with zero setup.

## How to use

### As a Claude Code skill

1. Copy this folder into `~/.claude/skills/field-manual/`:
   ```bash
   mkdir -p ~/.claude/skills
   cp -r /path/to/concepts_to_playbook ~/.claude/skills/field-manual
   ```
2. Open Claude Code in any working directory
3. Say: *"Build me a field manual on [topic]"*

### Trigger phrases

- "Create a learning playbook for X"
- "Research and build a guide on X"
- "Find the best resources to learn X"
- "Zero to hero playbook on X"
- "Internet-researched guide to X"
- "Comprehensive curated resource guide for X"


## Design philosophy

### Real resources, never hallucinated

Every external link is found through web search and validated. YouTube callouts include exact timestamps. GitHub spotlights include star count and last-updated year. Resources older than 3 years get a year badge; older than 5 are excluded unless seminal.

### Curated content visually separated from generated content

Resource cards always use a warm amber tint with a left border — the eye instantly distinguishes "external authoritative source" from "Claude-generated teaching." No mixing, no ambiguity.

### Quizzes test application, not recall

No "What does CAP stand for?" Instead: "Your read replicas are lagging by 30 seconds during peak traffic — which CAP trade-off explains this and what's the fix?"

### Production-grade, not lecture-grade

Every section connects to something practitioners actually do — choose architectures, debug systems, pass interviews, evaluate trade-offs. If a section doesn't help the reader DO something, it gets cut.

### Aesthetic: Technical Field Manual

Premium annotated technical reference. Authoritative dark slate background, amber accent, typographically precise. Not the typical purple-gradient AI look.

## Skill structure

```
field-manual/
├── SKILL.md                              # Main skill instructions (5-phase pipeline)
├── references/
│   ├── styles.css                        # Full design system (never regenerated)
│   ├── main.js                           # All interactive behaviors (never regenerated)
│   ├── _base.html                        # Shell with title + sidebar placeholders
│   ├── _footer.html
│   ├── build.sh                          # Assembles sections/ → index.html
│   ├── topic-scoping.md                  # Phase 0: scope + complexity routing rules
│   ├── research-quality-signals.md       # Authority signals: domain, stars, views, recency
│   ├── section-brief-schema.md           # Enforced schema for all section briefs
│   ├── content-philosophy.md             # Writing rules for technical audience
│   ├── resource-patterns.md              # Inline patterns for YouTube, GitHub, docs, blogs
│   ├── design-system.md                  # Color tokens, typography, spacing, components
│   ├── interactive-elements.md           # HTML patterns: diagrams, code blocks, quizzes
│   └── resource-registry-template.json   # Shared deduplication ledger schema
├── 2026-05-02-zero-to-hero-playbook-design.md   # Original design spec
└── output/                               # Generated playbooks land here (gitignored)
```

