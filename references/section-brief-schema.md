# Section Brief Schema

Every brief file in `briefs/0N-slug.md` MUST conform to this schema exactly.
Phase 2.5 (Research Review Gate) rejects any brief missing required fields and re-dispatches
the research agent with this schema attached.

---

## Required Fields

## Meta
- section_id: 0N           (e.g., 01, 02 — zero-padded)
- title: string            (section title as it appears in the sidebar)
- objectives: string[]     (2–4 learning objectives, plain English)
- routing: simple | standard | deep
- status: DRAFT | READY    (Phase 2.5 sets READY; only READY briefs proceed to Phase 3)

## Search Queries (typed)
Queries per source type. Each agent executes these verbatim or variations of them.
- official_docs: ["<query 1>", "<query 2>"]
- youtube_tutorial: ["<query>"]
- github_example: ["<query>"]
- blog_explainer: ["<query>"]
- rfc_paper: ["<query>"]    (omit entire line if not applicable to this section)

## Research Findings

### Official Documentation
Each entry on its own line:
- url: https://...
  title: string
  description: 1–2 sentence summary
  year: YYYY
  quality_signal: "official domain" | "N stars" | "N monthly views" | etc.
  flags: []   (options: paywalled, deprecated, version_specific)

### GitHub Resources
(same entry format as above)

### Video Content
(same entry format, plus:)
  timestamp_start: MM:SS
  timestamp_end: MM:SS

### Blog / Article Resources
(same entry format)

### Papers / RFCs
(same entry format; omit section if no papers found)

## Key Facts & Numbers
Bullet list of specific data points to embed in section content.
- e.g., "Kafka can sustain 1M+ messages/sec per broker"
- e.g., "Default replication factor is 3 in production"
These must be cited from the research findings above.

## Code Examples
Each example block includes source URL and attribution.
Source: https://github.com/...
Attribution: "from kelseyhightower/kubernetes-the-hard-way"
[code block here]

## Diagrams to Recreate as SVG
List each diagram the writing agent should build inline as SVG.
- name: "Request lifecycle"
  description: Shows how a client request flows through ingress → service → pod
  source_url: https://... (reference image to model SVG from)
  components: ["Client", "Ingress", "Service", "Pod A", "Pod B"]

## Teaching Notes
- metaphor_suggestion: string (a metaphor for the section's core concept)
- common_misconceptions: ["misconception 1", "misconception 2"]
- previous_section_context: string (what the prior section covered, for transitions)
- next_section_context: string (what the next section covers, for transitions)

## Reference File Sections Needed
List only the specific sections from each reference file this writing agent needs.
- interactive-elements.md: [§2 code blocks, §4 callout boxes, §6 comparison tables]
- design-system.md: [§1 color tokens, §3 typography]
- resource-patterns.md: [§1 concept anchor cards, §3 resource shelf]

---

## Validation Rules (checked by Phase 2.5)

1. `status: DRAFT` — must be present; Phase 2.5 sets to `READY`
2. `## Research Findings` must have at least **2 quality resources** total (any source type)
3. Any resource with `flags: [deprecated]` must NOT appear in `## Resource Shelf` content
4. `## Key Facts & Numbers` must have at least 2 entries — prevents content-free sections
5. `## Reference File Sections Needed` must be present — prevents agents loading full files
6. If `routing: simple` and this is sections 5–7 (Internals, Production Patterns, Hands-On) — verify these sections are not in the curriculum (they should have been merged or dropped)
