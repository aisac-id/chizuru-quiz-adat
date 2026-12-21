# Graph Report - aisac-id__chizuru-quiz-adat  (2026-12-21)

## Corpus Check
- 11 files · ~4,844 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 89 nodes · 91 edges · 12 communities (10 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `86e56dd3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- steps
- package.json
- ci.yml
- HARNESS — chizuru-quiz-adat
- lint.mjs
- check-hardcode.mjs
- serve.mjs
- Chizuru Quiz Adat
- on
- scripts
- AGENTS.md
- data.js

## God Nodes (most connected - your core abstractions)
1. `steps` - 6 edges
2. `with` - 6 edges
3. `scripts` - 5 edges
4. `@playwright/test` - 4 edges
5. `walk()` - 4 edges
6. `on` - 3 edges
7. `concurrency` - 3 edges
8. `quality` - 3 edges
9. `pull_request` - 2 edges
10. `push` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (12 total, 2 thin omitted)

### Community 0 - "steps"
Cohesion: 0.18
Nodes (11): steps, if, name, run, uses, with, cache, name (+3 more)

### Community 1 - "package.json"
Cohesion: 0.20
Nodes (8): description, devDependencies, @playwright/test@1.65.1, name, private, type, version, @playwright/test

### Community 2 - "ci.yml"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, quality, name, permissions, contents (+1 more)

### Community 3 - "HARNESS — chizuru-quiz-adat"
Cohesion: 0.20
Nodes (9): 1. Identitas, 2. Aturan yang berlaku + pengecualian, 3. Struktur folder & batas ukuran, 4. Konfigurasi (nol hardcode), 5. Quality gates, 6. Definition of Done (per PR), 7. Review checklist (ringkas), 8. Alur rilis & bukti rilis (+1 more)

### Community 4 - "lint.mjs"
Cohesion: 0.22
Nodes (7): extname(), findings, FORBIDDEN, root, SKIP_DIRS, SOURCE_EXT, walk()

### Community 5 - "check-hardcode.mjs"
Cohesion: 0.22
Nodes (6): findings, PATTERNS, root, SCAN_EXT, SKIP_FILES, tracked

### Community 6 - "serve.mjs"
Cohesion: 0.25
Nodes (5): ALLOWED_HOSTS, BLOCKED_DIRS, MIME, port, root

### Community 7 - "Chizuru Quiz Adat"
Cohesion: 0.33
Nodes (5): Cara Main, Chizuru Quiz Adat, Lisensi, Mainkan, Teknis

### Community 8 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, branches, branches

### Community 9 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, check:hardcode, lint, serve, test

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `quality` connect `ci.yml` to `steps`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Why does `steps` connect `steps` to `ci.yml`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._