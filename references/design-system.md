# Design System Reference

> Read §1 and §3 for all writing agents. Read §2 only for agents writing SVG-heavy sections.

## §1 Color Tokens (use in inline styles or SVGs)

Background:
  --bg-primary:   #0d0f14   (page background)
  --bg-secondary: #13161e   (sidebar, secondary surfaces)
  --bg-card:      #181c27   (cards, elevated surfaces)
  --bg-code:      #0e1117   (code block background)
  --bg-resource:  #1a1710   (resource card background — warm amber tint)

Accents:
  --amber:        #f59e0b   (primary: resource cards, CTAs, active nav, section numbers)
  --amber-hover:  #d97706
  --amber-dim:    rgba(245,158,11,0.12)  (amber backgrounds)
  --amber-border: rgba(245,158,11,0.3)  (amber borders)
  --indigo:       #6366f1   (secondary: code blocks, diagrams, quiz correct)
  --indigo-dim:   rgba(99,102,241,0.12)
  --emerald:      #10b981   (success, pro tips, correct patterns)
  --emerald-dim:  rgba(16,185,129,0.12)
  --red:          #ef4444   (anti-patterns, warnings, YouTube callouts)
  --red-dim:      rgba(239,68,68,0.12)

Text:
  --text-primary:   #f1f5f9  (headings, strong, active elements)
  --text-secondary: #94a3b8  (body paragraphs, descriptions)
  --text-muted:     #475569  (labels, metadata, muted annotations)

Borders:
  --border:         #1e2433
  --border-light:   #252d3d

## §2 SVG Diagram Color Rules

| Element | Value |
|---|---|
| SVG background | #0d0f14 or transparent |
| Node fill | #181c27 |
| Node stroke | #1e2433 |
| Node border-radius | rx="8" |
| Primary flow arrow | #6366f1 (indigo) |
| Critical path / highlight | #f59e0b (amber) |
| Warning / error path | #ef4444 (red) |
| Success / optional path | #10b981 (emerald) |
| Label text | #f1f5f9 |
| Annotation text | #94a3b8 |
| Muted text | #475569 |
| Step circle fill | #f59e0b |
| Step circle text | #0d0f14 |
| Dashed lines | stroke-dasharray="6,3" (optional/async flows) |

## §3 Typography

| Role | Font | Weight | Size |
|---|---|---|---|
| Section title (h1) | Syne | 800 | --text-4xl (2.25rem) |
| Screen heading (h2) | Syne | 700 | --text-2xl (1.5rem) |
| Body paragraph | DM Sans | 400 | --text-base (0.95rem) |
| Resource card title | Space Grotesk | 600 | --text-sm |
| Code labels / badges | JetBrains Mono | 400 | --text-xs |
| Code content | JetBrains Mono | 400 | --text-sm |

Line heights:
- Headings: --leading-tight (1.2)
- Body: --leading-normal (1.75)
- Code: 1.7 (hardcoded in styles.css)

## §4 Spacing Scale

  --space-1:  0.25rem  (4px)
  --space-2:  0.5rem   (8px)
  --space-3:  0.75rem  (12px)
  --space-4:  1rem     (16px)
  --space-5:  1.25rem  (20px)
  --space-6:  1.5rem   (24px)
  --space-8:  2rem     (32px)
  --space-10: 2.5rem   (40px)
  --space-12: 3rem     (48px)
  --space-16: 4rem     (64px)
  --space-20: 5rem     (80px)

Use --space-16 between screens within a section.
Use --space-8 between elements within a screen.
