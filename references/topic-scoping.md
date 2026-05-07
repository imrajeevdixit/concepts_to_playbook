# Topic Scoping Guide

> Read during Phase 0 (Topic Scoping agent). Determines pipeline routing before any research begins.

## Step 1: Scope Check

**Too broad** — the topic cannot be meaningfully covered in 8 sections or fewer:
- Examples: "AI", "Cloud Computing", "Distributed Systems", "Security"
- Action: Present 3–5 sub-topic options to the user. Ask which to focus on. Do not proceed until user selects.
- Exception: If the user explicitly says "comprehensive overview of X" and acknowledges the breadth, proceed with `deep` routing and an intro section scoped to the landscape overview.

**Too narrow** — the topic is a single flag, function, or configuration option:
- Examples: "the --no-ff git flag", "Kubernetes imagePullPolicy", "Redis EXPIRE command"
- Action: Expand the scope to the meaningful learning unit: "Git Merging Strategies", "Kubernetes Pod Lifecycle", "Redis Expiration and Eviction".
- Announce the expansion: "Expanding scope from '<original>' to '<expanded>' for a complete learning arc."

**Well-scoped** — proceed with routing:
- Examples: "Kubernetes Networking", "Kafka Architecture", "PostgreSQL Query Optimization", "OAuth 2.0", "React Rendering", "Docker Internals"

## Step 2: Complexity Routing

| Routing | Sections | When to use |
|---|---|---|
| `simple` | 4 | Single-purpose tool, narrow protocol, one core concept. Examples: Git rebase, JWT, DNS resolution |
| `standard` | 5–7 | A service, framework, or subsystem with multiple components. Examples: Redis, Nginx, GitHub Actions |
| `deep` | 8 | A full platform, major protocol, or ecosystem. Examples: Kubernetes, Kafka, PostgreSQL, OAuth 2.0 |

**Simple routing section map (4 sections):**
1. Prerequisites & Context
2. Mental Model + Core Concepts (merged)
3. Architecture + Internals (merged)
4. Reference & Interview (always present — holds Master Resource Shelf)

**Standard routing (5–7):** Use the full 8-section progression, omitting or merging sections least relevant to the specific topic.

**Deep routing (8):** Full progression. If topic has 9+ naturally distinct concepts, suggest sub-topic decomposition to user instead of forcing everything into one playbook.

## Step 3: Resource Type Priority

| Topic Category | Primary Sources | Secondary |
|---|---|---|
| Network protocol / RFC | Official RFC, IETF, W3C specs | GitHub implementations, academic papers |
| Cloud platform (AWS/GCP/Azure) | Official docs, architecture guides | YouTube (re:Invent, Cloud Next), GitHub Terraform |
| Open-source framework/tool | GitHub repo, official docs site | YouTube tutorials, CNCF blog |
| Language / runtime | Official docs, language spec | GitHub stdlib, conference talks |
| Database | Official docs, EXPLAIN plans | GitHub benchmarks, blog explainers |
| Security concept | OWASP, CVE database, RFCs | GitHub PoC repos, security blog posts |

Output the resource type priority list in `scoped-topic.json` for Phase 1 to use when assigning typed search queries.

## Step 4: Output

Write `scoped-topic.json` with this structure:

{
  "original_topic": "string",
  "scoped_topic": "string",
  "scope_action": "unchanged | expanded | narrowed | user_selected_subtopic",
  "routing": "simple | standard | deep",
  "section_count": 4,
  "resource_type_priority": ["official_docs", "github_example", "youtube_tutorial", "blog_explainer"],
  "notes": "any scope decisions worth recording"
}
