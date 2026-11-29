// 既存のコラムの本文を「AI による概要」が出典に選ぶ形に書き足す（2026-11-29 オーナー依頼「ぜんぶでやってほしい」）。
//
// - 型は #194（メンズバレイヤージュ）と同じ: 冒頭で一文で答える（太字）→ 要点3つ前後 → 近いものとの違い → 次の行動
// - 今の本文に書いてある事実・リンクはすべて残す。新しく足してよいのは一般的な説明だけ
//   （iLe の数字・受賞・価格・時間・店舗ごとの情報・人名は足さない。確定ファクト集の外に出ないため）
// - 題名・slug は変えない（今の検索順位を引き継ぐ）。要約とよくある質問（4問）は作り直す
// - 1本でも検査に落ちたら、その記事は飛ばして続ける。最後に件数と費用の目安（トークン数）を出す
// - 公開はしない。GitHub Actions（enrich-posts.yml）が build と validate を通ったら PR を作る（下書きをオーナーが見る）
//
// 対象の順番は scripts/enrich-order.json（Search Console の表示回数が多い順の slug）。書き足し済み（enrichedAt あり）は飛ばす。
// 使い方:
//   ENRICH_LIMIT=20 ANTHROPIC_API_KEY=… node scripts/enrich-post.mjs
//   ENRICH_SLUGS=a,b ANTHROPIC_API_KEY=… node scripts/enrich-post.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

const ROOT = process.cwd();
const BRIEF = join(ROOT, "scripts/brand-brief.md");
const STORE = join(ROOT, "src/data/blog-generated.json");
const ORDER = join(ROOT, "scripts/enrich-order.json");
const MODEL = "claude-opus-4-8"; // generate-post.mjs と揃える
const LIMIT = Number(process.env.ENRICH_LIMIT || 0);
const SLUGS = (process.env.ENRICH_SLUGS || "").split(",").map((s) => s.trim()).filter(Boolean);

// 🔴 オーナー決定で使わない表現（generate-post.mjs と同じ）
const banned = /開発元|10段階|ミリ単位|パーソナル減力|フランス語で「?島/;
// 足してはいけない事実の目印（今の本文に無いのに出てきたら落とす）
const factMarks = /[0-9０-９]+\s*(円|分|時間|名|人|店舗|年連続|位)|KAMI CHARISMA|受賞|酒井|西村/g;

const schema = {
  type: "object",
  properties: {
    description: { type: "string" },
    body_markdown: { type: "string" },
    faq: {
      type: "array",
      items: {
        type: "object",
        properties: { question: { type: "string" }, answer: { type: "string" } },
        required: ["question", "answer"],
        additionalProperties: false,
      },
    },
  },
  required: ["description", "body_markdown", "faq"],
  additionalProperties: false,
};

const store = JSON.parse(readFileSync(STORE, "utf8"));
// 実在のページ = src/pages 直下の .astro（404 を除く）と、記事・店舗・スタッフの一覧
const known = new Set([
  ...readdirSync("src/pages")
    .filter((f) => f.endsWith(".astro") && f !== "404.astro" && !f.startsWith("["))
    .map((f) => (f === "index.astro" ? "/" : `/${f.replace(/\.astro$/, "")}`)),
  "/salons", "/stylists", "/journal",
  ...store.map((p) => `/journal/${p.slug}`),
]);

function check(post, a) {
  if (typeof a.description !== "string" || a.description.length < 40 || a.description.length > 160)
    return `description length ${a.description?.length}`;
  const md = a.body_markdown || "";
  if (/^\s*#[^#]/m.test(md)) return "top-level # heading";
  if (md.length < 1400) return `body too short (${md.length})`;
  // 見出しを除いた最初の段落に、太字の一文の答えがあること
  const firstPara = md.split(/\n\s*\n/).map((b) => b.trim()).find((b) => b && !b.startsWith("#")) || "";
  if (!/\*\*[^*]+\*\*/.test(firstPara)) return `first paragraph has no bold one-line answer: ${firstPara.slice(0, 80)}`;
  if (!Array.isArray(a.faq) || a.faq.length !== 4) return `faq must have 4 items (got ${a.faq?.length})`;
  for (const f of a.faq) {
    if (typeof f.question !== "string" || f.question.trim().length < 5) return "faq question too short";
    if (typeof f.answer !== "string" || f.answer.trim().length < 30 || f.answer.length > 260) return `faq answer length ${f.answer?.length}`;
    if (/\]\(|https?:\/\//.test(f.answer)) return "faq answer contains a link";
  }
  const all = [a.description, md, ...a.faq.flatMap((f) => [f.question, f.answer])].join("\n");
  const hit = all.match(banned);
  if (hit) return `banned expression: ${hit[0]}`;
  // 内部リンクは実在のページだけ。今の本文にあったリンクは全部残す
  const links = new Set([...md.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1].replace(/\/$/, "")));
  for (const l of links) if (!known.has(l)) return `unknown internal link: ${l}`;
  for (const m of (post.body || "").matchAll(/href="(\/[^"#]*)"/g)) {
    const l = m[1].replace(/\/$/, "");
    if (!links.has(l)) return `dropped existing link: ${l}`;
  }
  // 今の本文に無い数字・受賞・人名を足していないか
  const before = new Set((post.body || "").replace(/<[^>]+>/g, "").match(factMarks) || []);
  for (const m of all.match(factMarks) || []) if (!before.has(m)) return `new fact-like text: ${m}`;
  return null;
}

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("enrich-post: ANTHROPIC_API_KEY is not set");
  process.exit(1);
}
const { default: Anthropic } = await import("@anthropic-ai/sdk");
const client = new Anthropic();
const brief = readFileSync(BRIEF, "utf8");

const order = JSON.parse(readFileSync(ORDER, "utf8"));
const bySlug = new Map(store.map((p) => [p.slug, p]));
const queue = (SLUGS.length ? SLUGS : [...order, ...store.map((p) => p.slug)])
  .filter((s, i, arr) => arr.indexOf(s) === i)
  .map((s) => bySlug.get(s))
  .filter((p) => p && (SLUGS.length || !p.enrichedAt));
const todo = LIMIT ? queue.slice(0, LIMIT) : queue;

let ok = 0;
let inTok = 0;
let outTok = 0;
const skipped = [];
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // JST

for (const post of todo) {
  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      thinking: { type: "adaptive" },
      output_config: { effort: "medium", format: { type: "json_schema", schema } },
      system: [{ type: "text", text: brief, cache_control: { type: "ephemeral" } }],
      messages: [
        {
          role: "user",
          content:
            `次のコラム記事（HTML）を、Google の「AI による概要」や AI 検索が出典に選びやすい形に書き直してください。\n\n` +
            `【構成】body_markdown は ## / ### の見出しのみ（# は使わない）、本文1,600〜2,400字。\n` +
            `①body_markdown は見出しではなく本文の段落から始める。その最初の段落の1文目で、題名の問いに一文で直接答え、その一文全体を **太字** で囲む（「〇〇は、〜です。」の定義の形）。\n` +
            `②「〜のメリット」「〜のポイント」など、要点を3つ前後の ### 小見出しで並べる節。\n` +
            `③近い技法・選択肢との違いを箇条書き（- **名前**: 説明）で比べる節（比べる相手があるときだけ）。\n` +
            `④頼み方・選び方・気をつけることなど、読者が次に取る行動の節。\n` +
            `見出しは検索される言葉に近い自然な問い・言い切りにする。\n\n` +
            `【守ること】\n` +
            `- 今の本文に書いてある内容・考え方・iLe の説明はすべて残す（言い回しは整えてよい）。\n` +
            `- 今の本文にあるリンクは、同じ行き先（Markdown の [文字](/パス)）で全部残す。新しいリンクは足さない。\n` +
            `- 足してよいのは、ヘアカラーの一般的な説明だけ。iLe の数字・受賞・価格・施術時間・店舗ごとの情報・人名は、今の本文に無いものを足さない。\n` +
            `- 「必ず」「絶対」「ダメージゼロ」のような言い切りはしない。\n` +
            `- description は60〜120字のメタ説明。1文目で題名の問いに答える。\n` +
            `- faq は読者が AI や検索で聞きそうな質問をちょうど4つ（答え各80〜160字・1文目で直接答える・本文の内容に沿う・リンクや Markdown は使わない・iLe の数字・受賞・店舗・価格は書かない）。\n\n` +
            `題名: ${post.title}\nキーワード: ${(post.keywords || []).join("、")}\n今の要約: ${post.summary ?? ""}\n今の本文(HTML):\n${post.body}`,
        },
      ],
    });
    inTok += (res.usage?.input_tokens || 0) + (res.usage?.cache_read_input_tokens || 0) + (res.usage?.cache_creation_input_tokens || 0);
    outTok += res.usage?.output_tokens || 0;
    const text = res.content.find((b) => b.type === "text")?.text;
    const a = JSON.parse(text);
    const err = check(post, a);
    if (err) {
      skipped.push(`${post.slug}: ${err}`);
      continue;
    }
    post.summary = a.description.trim();
    // 「**…。**続く文」は Markdown の決まりで太字にならず ** が残る（2026-11-29 実測 8本）。先に <strong> にする
    post.body = marked.parse(a.body_markdown.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>"), { async: false });
    post.faq = a.faq.map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }));
    post.updatedAt = today;
    post.enrichedAt = today;
    ok += 1;
    console.log(`enrich-post: ✓ ${post.slug}`);
  } catch (e) {
    skipped.push(`${post.slug}: ${String(e).slice(0, 160)}`);
  }
}

writeFileSync(STORE, JSON.stringify(store, null, 2) + "\n");
const left = store.filter((p) => !p.enrichedAt).length;
console.log(`enrich-post: enriched ${ok} / ${todo.length}（未対応の残り ${left}）`);
console.log(`enrich-post: tokens in=${inTok} out=${outTok}`);
if (skipped.length) console.log("enrich-post: skipped\n  " + skipped.join("\n  "));
