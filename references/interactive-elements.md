# Interactive Elements

> Read only the sections relevant to your brief's "Reference File Sections Needed" list.

## §1 Section Structure

Every section file contains only the `<section>` block — no `<html>`, `<head>`, `<body>` tags.

```html
<section class="section" id="section-N">
  <div class="section-content">

    <div class="section-header">
      <span class="section-num">Section N — SECTION_SLUG</span>
      <h1 class="section-title">SECTION_TITLE</h1>
      <p class="section-subtitle">SECTION_SUBTITLE_ONE_SENTENCE</p>
    </div>

    <!-- Screens go here -->
    <div class="screen reveal">...</div>
    <div class="screen reveal">...</div>

    <!-- Resource Shelf always last before quiz -->
    <!-- Quiz always last -->

  </div>
</section>
```

Screens use `class="screen reveal"` for scroll-triggered entry animation.
Groups of cards/steps use `class="stagger"` on the parent — children animate in with 100ms delays.

---

## §2 Code Blocks

```html
<div class="code-block">
  <div class="code-block-header">
    <span class="code-block-lang">LANGUAGE</span>
    <button class="code-copy-btn">Copy</button>
  </div>
  <pre><code>YOUR CODE HERE</code></pre>
</div>
```

Attribution line below code blocks (if from a real source):
```html
<p style="font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-2);">Source: <a href="SOURCE_URL" target="_blank" style="color: var(--indigo);">ORG/REPO</a></p>
```

---

## §3 SVG Diagrams

Inline SVG in a `.diagram-wrap` container. Always use `viewBox` — never fixed width/height attributes.

```html
<div class="diagram-wrap reveal">
  <svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
    <!-- Background -->
    <rect width="800" height="400" fill="#0d0f14"/>

    <!-- Node -->
    <rect x="50" y="150" width="140" height="60" rx="8" fill="#181c27" stroke="#1e2433" stroke-width="1"/>
    <text x="120" y="185" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="#f1f5f9">NodeLabel</text>

    <!-- Arrow markers -->
    <defs>
      <marker id="arrow-indigo" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#6366f1"/>
      </marker>
      <marker id="arrow-amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b"/>
      </marker>
    </defs>

    <!-- Primary flow arrow (indigo) -->
    <line x1="190" y1="180" x2="310" y2="180" stroke="#6366f1" stroke-width="1.5" marker-end="url(#arrow-indigo)"/>

    <!-- Numbered step circle (amber) -->
    <circle cx="250" cy="165" r="12" fill="#f59e0b"/>
    <text x="250" y="170" text-anchor="middle" font-family="Syne" font-size="11" font-weight="700" fill="#0d0f14">1</text>
  </svg>
  <p class="diagram-caption">DIAGRAM_CAPTION</p>
</div>
```

For full-bleed diagrams: add class `diagram-bleed` to the wrapper.
Keep max 8 components per diagram. Split into a sequence of 2 diagrams if more are needed.

---

## §4 Callout Boxes

```html
<div class="callout callout-concept reveal">
  <span class="callout-icon">🔑</span>
  <div class="callout-body">
    <span class="callout-label">Key Concept</span>
    <p>THE_CORE_INSIGHT_ONE_OR_TWO_SENTENCES</p>
  </div>
</div>
```

Types:
- `callout-tip` + 💡 + label "TIP"
- `callout-warning` + ⚠️ + label "WARNING"
- `callout-concept` + 🔑 + label "KEY CONCEPT"
- `callout-deep` + 🔬 + label "DEEP DIVE"

For collapsible deep dives:
```html
<div class="collapsible">
  <button class="collapsible-trigger">
    🔬 Deep Dive: TITLE
    <span class="collapsible-arrow">▼</span>
  </button>
  <div class="collapsible-body">
    <p>ADVANCED_CONTENT</p>
  </div>
</div>
```

---

## §5 Pattern Cards and Step Cards

Pattern cards (3+ concepts in a grid):
```html
<div class="pattern-cards stagger">
  <div class="pattern-card reveal">
    <div class="pattern-card-icon">⚡</div>
    <div class="pattern-card-title">CARD_TITLE</div>
    <p class="pattern-card-desc">CARD_DESCRIPTION</p>
  </div>
</div>
```

Step cards (numbered sequence):
```html
<div class="step-cards stagger">
  <div class="step-card reveal">
    <div class="step-card-num">1</div>
    <div class="step-card-body">
      <strong>STEP_TITLE</strong>
      <p>STEP_DESCRIPTION</p>
    </div>
  </div>
</div>
```

---

## §6 Comparison Tables

```html
<div class="screen reveal">
  <h2 class="screen-heading">HEADING</h2>
  <table class="comparison-table">
    <thead>
      <tr>
        <th>Feature</th>
        <th class="highlight-col">Option A</th>
        <th>Option B</th>
        <th>Option C</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>ATTRIBUTE</td>
        <td class="highlight-col">VALUE</td>
        <td>VALUE</td>
        <td>VALUE</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## §7 Tab Groups

```html
<div class="tab-group">
  <div class="tab-list">
    <button class="tab-btn" data-tab="tab-a">LABEL A</button>
    <button class="tab-btn" data-tab="tab-b">LABEL B</button>
    <button class="tab-btn" data-tab="tab-c">LABEL C</button>
  </div>
  <div class="tab-panel" id="tab-a">CONTENT A</div>
  <div class="tab-panel" id="tab-b">CONTENT B</div>
  <div class="tab-panel" id="tab-c">CONTENT C</div>
</div>
```

---

## §8 Quizzes

```html
<div class="quiz-block" id="quiz-sectionN">
  <div class="quiz-question-block"
       data-correct="b"
       data-explanation-right="CORRECT_EXPLANATION"
       data-explanation-wrong="WRONG_EXPLANATION">
    <p class="quiz-q">QUESTION_TEXT</p>
    <!-- Optional scenario context: -->
    <div class="quiz-scenario">SCENARIO_DESCRIPTION</div>
    <div class="quiz-options">
      <button class="quiz-option" data-value="a" onclick="quizSelect(this)">
        <span class="quiz-radio"></span>OPTION_A_TEXT
      </button>
      <button class="quiz-option" data-value="b" onclick="quizSelect(this)">
        <span class="quiz-radio"></span>OPTION_B_TEXT
      </button>
      <button class="quiz-option" data-value="c" onclick="quizSelect(this)">
        <span class="quiz-radio"></span>OPTION_C_TEXT
      </button>
    </div>
    <div class="quiz-feedback"></div>
  </div>

  <div class="quiz-actions">
    <button class="quiz-check-btn" onclick="quizCheck('quiz-sectionN')">Check Answers</button>
    <button class="quiz-reset-btn" onclick="quizReset('quiz-sectionN')">Reset</button>
  </div>
</div>
```

---

## §9 Glossary Tooltips

```html
<span class="term" data-definition="PLAIN_ENGLISH_DEFINITION_TEACHING_HOW_TO_USE_THE_TERM">TERM</span>
```

Tooltip on first use per section only. Definition should teach the reader to USE the term,
not just define it: "A load balancer distributes traffic across multiple instances.
Tell your AI: 'add a load balancer in front of the service' when you want traffic split."
