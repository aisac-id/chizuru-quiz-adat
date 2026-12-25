# Chizuru Quiz Adat

> **Disclaimer fan-made (ID):** Kuis ini adalah karya penggemar (fan-made) tidak resmi. Karakter Chizuru Mizuhara adalah milik Reiji Miyajima dan Kodansha (Rent-A-Girlfriend). Proyek ini gratis, non-komersial, tidak berafiliasi dengan, dan tidak diendors oleh pemegang hak. Tidak diperjualbelikan. Semua ilustrasi adalah fan-art; hak atas karakter asli tetap milik pemegang hak. Pemegang hak dapat meminta penghapusan via [GitHub Issue](https://github.com/aisac-id/chizuru-quiz-adat/issues).
>
> **Fan-made disclaimer (EN):** This is an unofficial fan-made project. Chizuru Mizuhara is the property of Reiji Miyajima and Kodansha (Rent-A-Girlfriend). This project is free, non-commercial, not affiliated with or endorsed by the rights holders, and not for sale. All artwork is fan-art; rights to the original character remain with the rights holders. Rights holders may request removal via [GitHub Issue](https://github.com/aisac-id/chizuru-quiz-adat/issues).

<p align="center"><img src="promo/logo.png" width="96" alt="logo"></p>

![Key art](promo/hero.jpg)

| Software Box | Poster |
|---|---|
| ![Box](promo/box.jpg) | ![Poster](promo/poster.jpg) |

| Social Preview | Social Square |
|---|---|
| ![Social preview](promo/social-preview.png) | ![Social square](promo/social-square.png) |

Kuis tebak daerah asal kostum Chizuru Mizuhara — 100 kostum adat Indonesia & dunia.

## Cara Main
- Diberi gambar kostum, pilih daerah asalnya dari 4 pilihan.
- Skor & streak dicatat; rekor terbaik disimpan di browser (localStorage).
- 100 soal diacak setiap sesi.

## Mainkan
https://aisac-id.github.io/chizuru-quiz-adat/

## Teknis
Static HTML + JS, tanpa server. Buka `index.html` langsung atau via GitHub Pages.
Aset gambar fan-art di `assets/`, brand & promotion kit di `promo/`.
Bagian dari suite **CHIZURU GAMES** (4 game, 100 kostum) — video promo suite ada di arsip promo kit.

## Lisensi

| Komponen | Lisensi | Catatan |
|---|---|---|
| Kode (`index.html`, `data.js`, skrip) | [MIT](LICENSE) | Hanya kode; tidak memberi hak atas karakter atau gambar. |
| Aset gambar `assets/` (fan-art) | [All Rights Reserved](assets/LICENSE) | Hak karakter asli tetap pada Reiji Miyajima/Kodansha. |
| Fan-art `promo/` (brand kit) | All Rights Reserved | Ketentuan sama dengan [`assets/LICENSE`](assets/LICENSE). |
| Karakter Chizuru Mizuhara | © Reiji Miyajima/Kodansha | Rent-A-Girlfriend; tidak dilisensikan oleh repo ini. |

Atribusi lengkap, disclaimer ID/EN, dan kanal takedown: lihat [NOTICE](NOTICE).

Fan-made · gratis · non-komersial · tidak berafiliasi dengan Reiji Miyajima/Kodansha.

---

<!-- GRAPHIFY:START -->
## Architecture & Code Graph (Graphify)

> **For AI Agents & Engineers:** Start here before grepping the repository. Read [`docs/architecture/GRAPH_REPORT.md`](docs/architecture/GRAPH_REPORT.md) or query [`graphify-out/graph.json`](graphify-out/graph.json) to trace dependencies and blast radius with minimal context tokens.

| Metric | Value |
|---|---|
| **Code Files Indexed** | 11 files (~423 LoC, avg 38 LoC/file) |
| **AST Knowledge Graph** | 89 nodes · 91 edges · 12 communities |
| **Import Cycles** | 0 |
| **Graph Snapshot Commit** | `86e56dd` (2026-12-21) |

### Layer Breakdown
| Layer | Files | LoC |
|---|---:|---:|
| **App / Root** | 7 | 192 |
| **Scripts / CLI** | 3 | 177 |
| **Tests** | 1 | 54 |

### Top God Nodes (Highest Blast Radius)
| Symbol | File | Connections |
|---|---|---:|
| `lint.mjs` | `scripts/lint.mjs` | 12 |
| `check-hardcode.mjs` | `scripts/check-hardcode.mjs` | 11 |
| `HARNESS — chizuru-quiz-adat` | `HARNESS.md` | 9 |
| `serve.mjs` | `scripts/serve.mjs` | 9 |
| `package.json` | `package.json` | 8 |
| `ci.yml` | `github/workflows/ci.yml` | 7 |
| `steps` | `github/workflows/ci.yml` | 6 |
| `with` | `github/workflows/ci.yml` | 6 |

### Artifacts & Quick Agent Commands
- **Human & Agent Report:** [`docs/architecture/GRAPH_REPORT.md`](docs/architecture/GRAPH_REPORT.md)
- **Interactive Offline Graph (HTML):** [`docs/architecture/code_graph_report.html`](docs/architecture/code_graph_report.html)
- **Queryable Graph JSON:** [`graphify-out/graph.json`](graphify-out/graph.json)

```bash
# Refresh AST graph locally (zero LLM cost)
graphify update . --force

# Query connections / blast radius without full-repo grep
graphify explain "<SymbolName>" --graph graphify-out/graph.json
graphify affected "<SymbolName>" --graph graphify-out/graph.json
graphify path "<FromNode>" "<ToNode>" --graph graphify-out/graph.json
```
<!-- GRAPHIFY:END -->

## MCP (Claude dan aplikasi AI lain)

Folder `mcp/` berisi dua server MCP lokal: `chizuru-quiz-adat` untuk membaca isi proyek, dan `chizuru-quiz-adat-admin` untuk memeriksa dan mengubahnya. Cara menyambungkannya ada di [`mcp/README.md`](mcp/README.md).
