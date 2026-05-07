# Research Quality Signals

> Read during Phase 2 (Research Agents). Determines which resources to include vs exclude.

## What Makes a Resource High Quality

### Official Documentation
- Hosted on the project's own domain or official org domain (e.g., kubernetes.io, docs.docker.com, kafka.apache.org)
- Maintained by the project's core team (not a community mirror)
- Version-specific pages: prefer the latest stable version; note the version in the brief
- Signal: official domain = automatic high quality for its topic

### GitHub Repositories

| Signal | Threshold |
|---|---|
| Stars | ≥ 500 for third-party repos |
| Official org repo | Any star count (e.g., kubernetes/kubernetes) |
| Last commit | Within 18 months for actively maintained tools; older accepted for "foundational" repos |
| Open issues/PRs | Active project has recent activity; dead repos (no activity 3+ years) are excluded |

### YouTube Videos

| Signal | Threshold |
|---|---|
| Views | ≥ 10,000 for tutorials; ≥ 1,000 for niche advanced topics |
| Published | Within 3 years for fast-moving tech; within 5 years for stable concepts |
| Channel authority | Conference talks (KubeCon, re:Invent, PyCon), major tech YouTubers (TechWorld with Nana, Fireship, Traversy Media), or official channel |
| Specific timestamps | Must be identifiable — watch enough to find the relevant segment |

### Blog Posts / Articles

| Signal | Threshold |
|---|---|
| Author authority | Staff engineer at relevant company, maintainer of the project, or recognized expert |
| Publication | Official engineering blog (Netflix Tech Blog, AWS Blog, Cloudflare Blog) OR personal blog with established reputation |
| Recency | Within 3 years for accuracy-sensitive topics; older accepted if foundational |
| Specificity | Specific technical depth beats vague overview |

### Papers / RFCs
- IETF RFCs: always authoritative
- Academic papers: cite DOI when available; prefer papers with 50+ citations
- Conference papers: SOSP, OSDI, EuroSys, NSDI, SIGMOD, VLDB are gold-standard venues

## What to Exclude

Never include:
- Paywalled content without noting `flags: [paywalled]` — include the resource but flag it
- Content that is clearly deprecated or covers an end-of-life version — exclude entirely, note in brief
- "Top 10 X tutorials" listicles — go to the underlying resource directly
- AI-generated blog posts (no author, thin content, excessive hedging)
- Documentation mirrors or unofficial copies — go to the primary source
- YouTube videos where the relevant content cannot be timestamped — exclude or use a different resource

## Recency Rules

| Content Type | Age Threshold | Action if Exceeded |
|---|---|---|
| Cloud platform features | 2 years | Flag with [YYYY] badge |
| Framework/library docs | 3 years | Flag with [YYYY] badge |
| Protocol / RFC | No expiry (unless superseded) | Note if superseded |
| Architecture patterns | 5 years | Flag only if clearly outdated |
| Foundational CS concepts | No expiry | No flag needed |

Resources older than 5 years are excluded unless they are seminal:
- The original Kafka paper (2011), the Dynamo paper (2007), the MapReduce paper (2004) — always include these for relevant topics.
- The Kubernetes original design docs — include with the year noted.
