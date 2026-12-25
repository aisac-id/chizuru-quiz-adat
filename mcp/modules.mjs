// What the MCP servers of Chizuru Quiz (Tebak Adat Dunia) know and can do. See mcp/README.md.
//
// `ops` are the tools made for this game. Tools for the files of a module (list,
// read, search, change) come from kit.mjs by themselves.

import { existsSync } from "node:fs";
import { int, openProject, Refused, text } from "./kit.mjs";

const project = openProject(import.meta.url);

export { project };
export const key = "chizuru-quiz-adat";
export const name = "Chizuru Quiz: Tebak Adat Dunia";
export const about =
  "A fan-made browser quiz: 100 costumes, one question each, guess where it comes from. A question has the right region and three other regions. Player texts are Indonesian, keep it that way. Facts about costumes and cultures must be right: never guess one.";

/** A module without `door` is there for everybody. `edit` says which of its files the admin server may change. */
export const modules = {
  quiz: { title: "Quiz", about: "Halaman quiz dan data 100 kostum.", files: ["index.html", "data.js", "README.md", "LICENSE", "NOTICE"], edit: ["index.html", "data.js", "README.md"] },
  pictures: { title: "Gambar", about: "Gambar kostum dan promo.", files: ["assets/**", "promo/**"] },
  code: { title: "Kode dan CI", about: "Tes, skrip pemeriksa, dan setelan.", files: ["tests/**", "scripts/**", ".github/**", "package.json", "playwright.config.js"], edit: ["tests/**", "scripts/**", "package.json"], door: "admin" },
  internal: { title: "Dokumen internal", about: "Harness, aturan agen, dan laporan arsitektur.", files: ["AGENTS.md", "HARNESS.md", "docs/**"], edit: ["docs/**/*.md"], door: "admin" },
};

/** Checks the admin server may run. */
export const scripts = {
  lint: { about: "size limit and forbidden patterns", command: ["node", "scripts/lint.mjs"] },
  hardcode: { about: "the secret scan", command: ["node", "scripts/check-hardcode.mjs"] },
};

const costumes = () => project.literal("data.js", "COSTUMES");
function costume(id) {
  const found = costumes().find((c) => c.id === id);
  if (!found) throw new Refused(`There is no question ${id}. See list_costumes.`);
  return found;
}
/** data.js is one line, written like this. */
const onOneLine = (c) => `{${Object.entries(c).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(", ")}}`;

/** The end of the quiz as the page words it. */
function endMessages() {
  const source = project.read("index.html");
  const found = /\$\('end-msg'\)\.textContent=score>=(\d+)\?'([^']*)':score>=(\d+)\?'([^']*)':score>=(\d+)\?'([^']*)':'([^']*)';/.exec(source);
  if (!found) throw new Refused("The end messages are written in another way. Read index.html.");
  return [[Number(found[1]), found[2]], [Number(found[3]), found[4]], [Number(found[5]), found[6]], [0, found[7]]].map(([from_score, message]) => ({ from_score, message }));
}

export const ops = [
  {
    module: "quiz", name: "list_costumes", kind: "read", title: "List costumes", about: "The costumes of the quiz in pages: number, name, region. Filter by region or a part of the name.",
    input: { search: text(60, "Part of name or region").optional(), page: int(1, 100).default(1), limit: int(1, 100).default(25) },
    run: ({ search, page, limit }) => {
      const found = costumes().filter((c) => !search || `${c.name} ${c.region}`.toLowerCase().includes(search.toLowerCase()));
      return { total: found.length, page, costumes: found.slice((page - 1) * limit, page * limit).map(({ id, name: n, region }) => ({ id, name: n, region })) };
    },
  },
  {
    module: "quiz", name: "list_regions", kind: "read", title: "List regions", about: "Every answer the quiz can offer, with how many costumes come from it.", input: {},
    run: () => Object.entries(costumes().reduce((m, c) => ({ ...m, [c.region]: (m[c.region] ?? 0) + 1 }), {})).map(([region, n]) => ({ region, costumes: n })).sort((a, b) => a.region.localeCompare(b.region)),
  },
  {
    module: "quiz", name: "get_question", kind: "read", title: "Open a question", about: "The question for one costume with its picture, the right answer and what the player is told after answering. It gives the answer away.", input: { id: int(1, 1000, "Costume number from list_costumes") },
    run: ({ id }) => {
      const c = costume(id);
      return { id, picture_file: `assets/${c.file}`, question: `Kostum #${String(c.id).padStart(3, "0")} — dari mana asalnya?`, answer: c.region, explanation: `Ini ${c.name} (${c.region}).`, wrong_answers: "three other regions, chosen at random on every game" };
    },
  },
  {
    module: "quiz", name: "get_rules", kind: "read", title: "Rules and ranks", about: "How the quiz is played, how it is scored and the message at the end by score.", input: {},
    run: () => ({ questions: costumes().length, order: "random", choices: 4, score: "one point per right answer; a streak counts right answers in a row", best_score: "kept in the browser", end_messages: endMessages() }),
  },

  // ── Only for maintainers ──
  {
    module: "quiz", name: "set_costume", kind: "change", door: "admin", title: "Change a costume", about: "Changes name, region or pose text of one costume in data.js; only what is given. The region is the right answer of its question, so be sure it is true.",
    input: { id: int(1, 1000), name: text(60).optional(), region: text(60, "Like: Indonesia - Jawa. Prefer one from list_regions.").optional(), pose: text(120).optional() },
    run: ({ id, ...changes }) => {
      const before = costume(id);
      const after = { ...before };
      for (const [k, v] of Object.entries(changes)) if (v !== undefined) after[k] = v.trim();
      const source = project.read("data.js");
      if (!source.includes(onOneLine(before))) throw new Refused("data.js is written in another way. Change it with replace_text.");
      project.write("data.js", source.replace(onOneLine(before), () => onOneLine(after)));
      return { before, now: costume(id) };
    },
  },
  {
    module: "quiz", name: "check_quiz", kind: "read", door: "admin", title: "Check the quiz", about: "Checks ids are unique, every picture exists, every question has one right answer and at least three other regions, the page counts as many questions as there are, and no region is written two ways.", input: {},
    run: () => {
      const all = costumes();
      const problems = [];
      const seen = new Set();
      const regions = new Set(all.map((c) => c.region));
      for (const c of all) {
        if (seen.has(c.id)) problems.push(`number ${c.id} is used twice`);
        seen.add(c.id);
        if (!c.name?.trim() || !c.region?.trim()) problems.push(`${c.id}: name or region is empty`);
        if (!existsSync(project.at(`assets/${c.file}`))) problems.push(`${c.id}: assets/${c.file} is missing`);
      }
      if (regions.size < 4) problems.push("Fewer than four regions: a question cannot have three wrong answers");
      const written = new Map();
      for (const r of regions) {
        const k = r.toLowerCase().replace(/[^a-z0-9]/g, "");
        if (written.has(k)) problems.push(`"${written.get(k)}" and "${r}" look like the same region: a question could show both`);
        written.set(k, r);
      }
      const page = project.read("index.html");
      for (const [what, found] of [["the counter", /<b id="qno">1<\/b>\/(\d+)/], ["the end of the quiz", /if\(idx>=(\d+)\)/], ["the final score", /' \/ (\d+)'/]]) {
        const n = Number(found.exec(page)?.[1]);
        if (n !== all.length) problems.push(`index.html: ${what} says ${n}, there are ${all.length} costumes`);
      }
      return { ok: problems.length === 0, questions: all.length, regions: regions.size, problems };
    },
  },
];
