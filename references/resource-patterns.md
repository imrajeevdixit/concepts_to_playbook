# Resource Patterns

> Read during Phase 3 (writing sections). These are the exact HTML patterns to embed external resources.

## §1 Pattern 1: Concept Anchor Card

Use immediately after introducing a major concept. Links to the authoritative source.
Max 2 per screen. Official sources only (docs, specs, RFCs, or high-authority sources with strong quality signals).

```html
<a class="resource-anchor" href="RESOURCE_URL" target="_blank" rel="noopener">
  <span class="resource-anchor-icon">📄</span>
  <div class="resource-anchor-body">
    <div class="resource-anchor-label">Official Source</div>
    <div class="resource-anchor-title">RESOURCE_TITLE</div>
    <div class="resource-anchor-desc">ONE_LINE_DESCRIPTION</div>
  </div>
  <span class="resource-anchor-cta">→ Read</span>
</a>
```

Icon guide:
- 📄 official documentation
- 📐 specification or RFC
- 🏛️ official organization resource
- 📖 authoritative book or paper

---

## §2 Pattern 2: YouTube Segment Callout

One per section maximum. MUST include exact timestamps from the brief.
Never link to the start of a full video — always a specific segment.

```html
<a class="resource-youtube" href="YOUTUBE_URL_WITH_TIMESTAMP" target="_blank" rel="noopener">
  <div class="resource-youtube-play">▶</div>
  <div class="resource-youtube-body">
    <div class="resource-youtube-label">Watch: Exact Segment</div>
    <div class="resource-youtube-title">VIDEO_TITLE</div>
    <div class="resource-youtube-meta">
      <span class="resource-youtube-channel">CHANNEL_NAME</span>
      <span class="resource-youtube-ts">⏱ START_TS – END_TS (DURATION)</span>
    </div>
    <p class="resource-youtube-preview">WHAT_YOULL_SEE_ONE_SENTENCE</p>
  </div>
</a>
```

YouTube URL with timestamp format: `https://youtube.com/watch?v=VIDEO_ID&t=SECONDSs`
Convert MM:SS to seconds for the URL parameter.

---

## §3 Pattern 3: GitHub Spotlight

For production repos or specific implementation examples.
Must include star count and last updated year (from brief's Research Findings).
Minimum 500 stars, or any repo under the topic's official GitHub organization.

```html
<a class="resource-github" href="GITHUB_URL" target="_blank" rel="noopener">
  <span class="resource-github-icon">⭐</span>
  <div class="resource-github-body">
    <div class="resource-github-label">Real-World Example</div>
    <div class="resource-github-repo">ORG/REPO_NAME</div>
    <div class="resource-github-meta">
      <span class="resource-github-stars">⭐ STAR_COUNT</span>
      <span class="resource-github-year">Updated YEAR</span>
    </div>
    <p class="resource-github-desc">ONE_LINE_DESCRIPTION</p>
  </div>
</a>
```

---

## §4 Pattern 4: Section Resource Shelf

Place at the very END of every section, before the quiz.
Ranked order: Official → GitHub → Video → Blog.

```html
<div class="resource-shelf">
  <div class="resource-shelf-header">
    <span>📚</span>
    <span class="resource-shelf-label">Resources for this section</span>
  </div>
  <div class="resource-shelf-list">

    <a class="shelf-item" href="OFFICIAL_URL" target="_blank" rel="noopener">
      <span class="shelf-item-icon">📄</span>
      <span class="shelf-item-title">TITLE</span>
      <span class="shelf-item-meta">official docs</span>
    </a>

    <a class="shelf-item" href="GITHUB_URL" target="_blank" rel="noopener">
      <span class="shelf-item-icon">⭐</span>
      <span class="shelf-item-title">ORG/REPO</span>
      <span class="shelf-item-meta">STAR_COUNT stars</span>
    </a>

    <a class="shelf-item" href="YOUTUBE_URL" target="_blank" rel="noopener">
      <span class="shelf-item-icon">▶</span>
      <span class="shelf-item-title">VIDEO_TITLE</span>
      <span class="shelf-item-meta">CHANNEL · DURATIONm</span>
    </a>

    <a class="shelf-item" href="BLOG_URL" target="_blank" rel="noopener">
      <span class="shelf-item-icon">✍</span>
      <span class="shelf-item-title">BLOG_TITLE</span>
      <span class="shelf-item-meta">AUTHOR · YEAR</span>
    </a>

  </div>
</div>
```

Section 8 (Reference & Interview) gets a Master Playbook Shelf — all 10–15 best resources across the entire topic. Same HTML pattern but with label: "Master Resource Shelf — Complete Playbook".

---

## Global Resource Rules

1. Paywalled resources: Include with `<span class="badge-paywall">⚠ Paywall</span>` — never hide paywalled status
2. Resources older than 3 years: Add `<span class="badge-year">YYYY</span>` after the title
3. Deprecated resources: Do NOT include in HTML — they are flagged in the brief only
4. YouTube callouts: URL must include `&t=SECONDSs` timestamp parameter
5. GitHub spotlights: Must include star count as found in the brief's Research Findings
