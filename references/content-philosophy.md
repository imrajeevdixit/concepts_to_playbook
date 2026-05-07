# Content Philosophy

> Read during Phase 3 (writing sections). These rules govern every content decision.

## Voice and Style (Technical Audience)

This is NOT a beginner tutorial. The reader is a developer, architect, or engineer.

**Write like a principal engineer briefing a new hire:**
- Short, punchy sentences. Max 20 words where possible.
- No hedging language ("might", "could possibly", "in some cases").
- State facts directly: "Kafka uses page cache, not heap memory" — not "Kafka may use page cache."
- Challenge conventional wisdom. "Everyone says to use X — here's why that's wrong for Y."
- Cite specific numbers: latency benchmarks, throughput limits, memory overhead, version numbers.
- Use "you" to address the reader directly.
- Bold key terms **on first use only** in each section.

**Never write:**
- "In this section, we will cover..."
- "As you can see..."
- "It's worth noting that..."
- Em-dashes. Use periods or commas.
- Passive voice when active is possible.

## Visual Density Rules

Every screen must be **at least 50% visual** (diagrams, code blocks, cards, tables — anything non-paragraph).

**Convert text to visuals:**
- List of 3+ items → `pattern-cards` or `step-cards`
- Sequence of steps → SVG flow diagram or `step-cards`
- "A talks to B" → inline SVG sequence diagram
- Comparing two things → `comparison-table`
- Code explanation → `code-block` with callouts — never a paragraph *about* code
- Multi-variant content (AWS vs Azure vs GCP) → `tab-group`

**Text limits:**
- Max 3 sentences per paragraph
- No paragraph taller than 4 lines
- Every section must have at least one SVG diagram

## SVG Diagrams

Every section needs 1–2 custom SVG diagrams. Use the color palette from `design-system.md`:
- Node fill: `#181c27`, stroke: `#1e2433`
- Primary flow arrows: `#6366f1` (indigo)
- Critical path: `#f59e0b` (amber)
- Warning: `#ef4444`
- Labels: `#f1f5f9`, annotations: `#94a3b8`

Build SVGs inline in the HTML. Use `viewBox` for responsiveness. Max 8 components per diagram — split into multiple if needed. Add numbered step circles (amber circles with white numbers) for data flow walkthroughs.

## Code Examples

All code comes from the Research Findings in the brief. Do not invent code.

- Use the `.code-block` pattern from `interactive-elements.md`
- Always show the source attribution in a comment or below the block
- `white-space: pre-wrap` is enforced by styles.css — code wraps, no horizontal scroll
- Choose short, self-contained snippets (10–20 lines). Longer = use a GitHub Spotlight resource card instead.

## Callout Boxes

Four types, each with a specific purpose:
- `callout-tip` (amber) — practical advice the reader can act on immediately
- `callout-warning` (red) — anti-patterns or common mistakes with real consequences
- `callout-concept` (indigo) — KEY CONCEPT: the one thing to remember from this screen
- `callout-deep` (emerald) — optional deep dive; can be wrapped in a `.collapsible`

Use max **2 callouts per screen**. The `callout-concept` box should appear once per section at the most important concept.

## Resource Cards

Resource cards are visual anchors that link to real external material. They are NOT inline with prose — always place them:
1. Immediately AFTER the concept they support (Concept Anchor Card)
2. As a standalone element with breathing space above and below
3. Never inside a paragraph

One YouTube callout per section maximum. Include exact timestamps — never link to the start of a full video.

## Quizzes (end of each section)

Place one quiz per section, at the very end, after the Resource Shelf. 3–5 questions.

**Good quiz questions test application, not recall:**
- "You're adding a new service — where does it register?" (architecture understanding)
- "A user reports latency spikes at 2am. Where do you look first?" (debugging intuition)
- "Should you put this logic in the service mesh or the application layer? Why?" (tradeoffs)

**Bad quiz questions:**
- "What does X stand for?" (recall, not application)
- "Which flag enables verbose output?" (syntax, not understanding)

Use the quiz patterns from `interactive-elements.md`. Global function names: `quizSelect()`, `quizCheck()`, `quizReset()`.

## Glossary Tooltips

Technical terms get `.term` with `data-definition="..."` on FIRST USE per section only.
The definition should teach the reader to USE the term, not just define it.

Example: `<span class="term" data-definition="A Service Mesh is a dedicated infrastructure layer that handles service-to-service communication. You'd use this term when asking an AI to 'add mutual TLS via the service mesh' rather than 'add TLS to each service.'">service mesh</span>`

## One Concept Per Screen

Each `.screen` block within a section teaches exactly ONE idea. If a screen needs more than 4 paragraphs, split into two screens.
