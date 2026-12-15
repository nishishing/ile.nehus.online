// Auto-generate one SEO/LLMO "column" article for the iLe journal.
//
// Reads a brand brief + a curated SEO-topic list, asks Claude for a
// brand-grounded article as structured JSON, validates it hard, converts the
// Markdown body to HTML, and appends it to src/data/blog-generated.json.
//
// It does NOT commit or publish — the GitHub Action runs `npm run build` and
// `npm run validate` AFTER this, and only commits to main if both pass. So a
// hallucinated/broken article can't reach the live site: it either fails
// validation here or fails the build/validate gate.
//
// Usage:
//   ANTHROPIC_API_KEY=… node scripts/generate-post.mjs            # pick next unused topic
//   INPUT_TOPIC="…" node scripts/generate-post.mjs                # force a topic
//   node scripts/generate-post.mjs --mock                         # no API call (pipeline test)
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

const ROOT = process.cwd();
const BRIEF = join(ROOT, "scripts/brand-brief.md");
const TOPICS = join(ROOT, "src/data/seo-topics.json");
const STORE = join(ROOT, "src/data/blog-generated.json");
const IMAGE_POOL = join(ROOT, "src/data/journal-image-pool.json");
const MODEL = "claude-opus-4-8";
const MOCK = process.argv.includes("--mock") || process.env.GENERATE_MOCK === "1";

const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "column";

function fail(msg) {
  console.error(`generate-post: ${msg}`);
  process.exit(1);
}

// ---- pick a topic ----------------------------------------------------------
const topics = read(TOPICS);
const store = read(STORE);
const usedTopics = new Set(store.map((p) => p.topic).filter(Boolean));
const usedSlugs = new Set(store.map((p) => p.slug));

// 日付は日本時間で付ける（2026-12-03）。UTC だと朝 9時前の公開が前日付になり、
// 18:45 の見張りが「今日の記事が無い」と ❌ を出した（12/3 06:15 JST 公開の記事が 12/2 付になった）。
const nowJst = new Date(Date.now() + 9 * 60 * 60 * 1000);
const todayJst = nowJst.toISOString().slice(0, 10);

// 同じ日に2本出さない（2026-12-03）。GitHub の定時起動は最大 21時間遅れた実測があり、
// 遅れた回と手動の回・次の日の回が同じ日に重なりうる。手動（workflow_dispatch）は意図して出すので止めない。
if (process.env.GITHUB_EVENT_NAME === "schedule" && store.some((p) => p.publishedAt === todayJst)) {
  console.log(`generate-post: an article dated ${todayJst} (JST) already exists — skipping this scheduled run.`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `already=true\n`);
  process.exit(0);
}

let chosen;
if (process.env.INPUT_TOPIC && process.env.INPUT_TOPIC.trim()) {
  chosen = { topic: process.env.INPUT_TOPIC.trim(), keywords: [] };
} else {
  chosen = topics.find((t) => !usedTopics.has(t.topic));
}
if (!chosen) {
  // シード切れ。記事は書けない。
  // 🔴 これを「成功（異常なし）」と同じ出力にしない（2026-09-15）。
  //    旧実装は exit 0 だけで、Actions は success・LINE は「新規投稿なし（トピック切れの可能性）」の
  //    ℹ️ だった。9/14 に残り0件になった後、「異常なし」と「材料が無くて何もしていない」が
  //    見分けられなかった。ここで exhausted=true を出し、workflow 側で ⚠️ 通知＋run を赤にする。
  console.log("generate-post: SEED TOPICS EXHAUSTED — 0 unused topics in src/data/seo-topics.json. Nothing was generated.");
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, `exhausted=true\nremaining=0\n`);
  }
  process.exit(0);
}
console.log(`generate-post: topic = ${chosen.topic}`);

// 残弾の先行警告 (2026-08-17 COO承認): 枯渇「当日」に知るのでは補充が間に合わず数日空く。
// このrunで1件消費した後の未使用シード数を出力し、workflowのLINE通知が5件以下で警告を足す。
const remainingSeeds = topics.filter((t) => !usedTopics.has(t.topic) && t.topic !== chosen.topic).length;
console.log(`generate-post: remaining seed topics after this run = ${remainingSeeds}`);
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `remaining=${remainingSeeds}
`);
}

// ---- output schema ---------------------------------------------------------
const schema = {
  type: "object",
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    slug: { type: "string" },
    body_markdown: { type: "string" },
    keywords_used: { type: "array", items: { type: "string" } },
    // 記事の最後の「よくある質問」3つ（2026-10-20 オーナー選択「記事を AI が引用しやすい形に」）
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
  required: ["title", "description", "slug", "body_markdown", "keywords_used", "faq"],
  additionalProperties: false,
};

// ---- get the article (Claude, or a canned mock) ----------------------------
async function generate() {
  if (MOCK) {
    return {
      title: `【テスト】${chosen.topic}`,
      description:
        "これは generate-post の動作確認用に生成されたダミー記事です。ブリーチやハイトーンカラーの考え方を iLe の視点でまとめています。",
      slug: `mock-${slugify(chosen.topic)}-${Date.now().toString(36)}`,
      body_markdown:
        "## はじめに\n\nこれは generate-post のパイプライン検証用に用意したダミー本文です。実際の記事では、ブリーチやハイトーンカラーに関するテーマを iLe の視点でていねいに掘り下げていきます。\n\n## ブリーチの考え方\n\nブリーチは「色を抜く」だけの施術ではなく、数ヶ月先の状態まで見据えた設計が大切だと考えています。髪の状態を見極め、負担を最小限に抑えながらデザインしていきます。\n\n### ポイント\n\n- 履歴を読み解くことから始める\n- 透明感と手触りの両立を目指す\n- 色落ちの過程まで設計する\n\n詳しくは[エフェクトブリーチ](/effect-bleach)のページをご覧ください。仕上がりのご相談は[店舗一覧](/salons)からどうぞ。",
      keywords_used: chosen.keywords ?? [],
      faq: [
        { question: "テスト用の質問1は？", answer: "テスト用の答えです。髪の状態によって変わるため、施術前にご相談ください。" },
        { question: "テスト用の質問2は？", answer: "テスト用の答えです。ブリーチはダメージをゼロにはできないため、状態を見て判断します。" },
        { question: "テスト用の質問3は？", answer: "テスト用の答えです。詳しくはエフェクトブリーチのページをご覧ください。" },
      ],
    };
  }

  if (!process.env.ANTHROPIC_API_KEY) fail("ANTHROPIC_API_KEY is not set");
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  const client = new Anthropic();

  const brief = readFileSync(BRIEF, "utf8");
  const kw = (chosen.keywords ?? []).join("、");

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 12000,
    thinking: { type: "adaptive" },
    output_config: {
      effort: "low",
      format: { type: "json_schema", schema },
    },
    // Stable brand brief first, cached; volatile topic last.
    system: [
      { type: "text", text: brief, cache_control: { type: "ephemeral" } },
    ],
    messages: [
      {
        role: "user",
        content:
          `次のトピックで日本語のコラム記事を1本書いてください。\n\n` +
          `トピック: ${chosen.topic}\n` +
          (kw ? `必ず自然に織り込むSEOキーワード: ${kw}\n` : "") +
          `\n出力は指定のJSONスキーマに従ってください。` +
          `body_markdown は ## / ### の見出しのみ（# は使わない）、本文1,600〜2,400字程度。` +
          // Google の「AI による概要」が出典に選ぶ形（2026-11-29 オーナー依頼「ぜんぶでやってほしい」）
          `構成: ①最初の段落の1文目で、トピックの問いに一文で直接答える（**太字**にする。「〇〇は、〜です。」の定義の形）。` +
          `②「〜のメリット」「〜のポイント」など、要点を3つ前後の ### 小見出しで並べる節。` +
          `③近い技法・選択肢との違いを箇条書き（- **名前**: 説明）で比べる節（比べる相手があるトピックのみ）。` +
          `④頼み方・選び方・気をつけることなど、読者が次に取る行動の節。` +
          `見出しは検索される言葉に近い自然な問い・言い切りにする。` +
          `description はメタ説明用に60〜120字。slug は内容を表す英小文字ハイフン区切り。` +
          `faq は、この記事を読む人が AI や検索で実際に聞きそうな質問をちょうど3つと、その答え（各80〜160字・本文の内容に沿う）。` +
          `質問は「〜とは？」「〜はどのくらい？」のような自然な問いの形に。答えの1文目で問いに直接答える。` +
          `faq には iLe の数字・受賞・店舗ごとの情報・価格を書かない。リンクや Markdown 記法は使わない。`,
      },
    ],
  });

  const text = response.content.find((b) => b.type === "text")?.text;
  if (!text) fail("model returned no text block (output may have been truncated)");
  try {
    return JSON.parse(text);
  } catch {
    fail("model output was not valid JSON");
  }
}

// ---- validate --------------------------------------------------------------
function validate(a) {
  for (const f of ["title", "description", "slug", "body_markdown"]) {
    if (typeof a[f] !== "string" || !a[f].trim()) fail(`missing/empty field: ${f}`);
    if (/\b(undefined|null)\b/.test(a[f])) fail(`field ${f} contains undefined/null`);
  }
  if (a.description.length < 40 || a.description.length > 160)
    fail(`description length ${a.description.length} out of range (40–160)`);
  if (/^\s*#\s/m.test(a.body_markdown) || /^\s*#[^#]/m.test(a.body_markdown))
    fail("body uses a top-level # heading (must start at ##)");
  if (a.body_markdown.length < 200) fail("body too short");
  // よくある質問は3つちょうど（2026-10-20）
  if (!Array.isArray(a.faq) || a.faq.length !== 3) fail(`faq must have exactly 3 items (got ${a.faq?.length})`);
  for (const f of a.faq) {
    if (typeof f.question !== "string" || f.question.trim().length < 5) fail("faq question missing/too short");
    if (typeof f.answer !== "string" || f.answer.trim().length < 30 || f.answer.length > 260)
      fail(`faq answer length ${f.answer?.length} out of range (30–260)`);
    if (/\]\(|https?:\/\//.test(f.answer)) fail("faq answer must not contain links");
  }
  // 🔴 オーナー決定で使わない表現（2026-08-05「開発元」・2026-10-14「10段階診断」「ミリ単位の調整」「パーソナル減力」）
  const banned = /開発元|10段階|ミリ単位|パーソナル減力|フランス語で「?島/;
  const all = [a.title, a.description, a.body_markdown, ...a.faq.flatMap((f) => [f.question, f.answer])].join("\n");
  const hit = all.match(banned);
  if (hit) fail(`banned expression in article: ${hit[0]}`);
  // internal links must point at known, real pages
  const allowed = new Set(["/effect-bleach", "/salons", "/stylists", "/menu", "/faq", "/story"]);
  for (const m of a.body_markdown.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const path = m[1].split("#")[0].replace(/\/$/, "");
    if (!allowed.has(path)) fail(`body links to a non-allowed internal path: ${m[1]}`);
  }
}

// ---- main ------------------------------------------------------------------
const article = await generate();
validate(article);

let slug = slugify(article.slug);
while (usedSlugs.has(slug)) slug = `${slug}-2`;

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const publishedAt = todayJst;
const publishedAtLabel = `${MONTHS[nowJst.getUTCMonth()]} ${nowJst.getUTCDate()}, ${nowJst.getUTCFullYear()}`;

const post = {
  slug,
  category: "column",
  categoryLabel: "COLUMN",
  title: article.title.trim(),
  publishedAt,
  publishedAtLabel,
  summary: article.description.trim(),
  // 「**…。**続く文」は Markdown の決まりで太字にならず ** が残る（2026-11-29 実測 8本）。先に <strong> にする
  body: marked.parse(article.body_markdown.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>"), { async: false }),
  topic: chosen.topic,
  keywords: article.keywords_used ?? chosen.keywords ?? [],
  faq: article.faq.map((f) => ({ question: f.question.trim(), answer: f.answer.trim() })),
};

// ---- アイキャッチ -----------------------------------------------------------
// 自社4店(ile/nehus/sakae/nagaoka)の HPB スタイル写真と、/styles で公開済みのスタッフのインスタ写真を、リポジトリ内のプールから
// 記事に合うものを選んで付ける。🔴 他社サロンの写真は入れない（別の店の作品・別の店の顧客）。
// CI からは Mac のテンプレ置き場が見えないので、プールを先にリポジトリへ置いてある。
const pool = read(IMAGE_POOL);
const usedImages = new Set(store.map((p) => p.eyecatch?.url).filter(Boolean));
const free = pool.filter((p) => !usedImages.has(p.file));
const postText = `${post.title} ${post.topic} ${post.summary} ${post.keywords.join(" ")}`;
// 地域記事は店舗を合わせる（名古屋→sakae / 長岡→nagaoka / 原宿・表参道→ile,nehus）
const region = /名古屋|栄/.test(postText) ? ["sakae"]
  : /長岡|新潟/.test(postText) ? ["nagaoka"]
  : /原宿|表参道/.test(postText) ? ["ile", "nehus"] : null;
// 題とテーマに出る語は本文の要約より重く見る（「レッド・ボルドー」の記事に赤い髪の写真を付けるため・2026-12-16）
const headText = `${post.title} ${post.topic}`;
const scored = free
  .map((img) => {
    let score = img.keywords.reduce((n, k) => n + (headText.includes(k) ? 3 : postText.includes(k) ? 1 : 0), 0);
    // 「メンズ」の写真はメンズの記事のために取っておく
    if (img.keywords.includes("メンズ") && !headText.includes("メンズ")) score -= 5;
    if (region) score += region.includes(img.store) ? 3 : -2;
    return { img, score };
  })
  .sort((a, b) => b.score - a.score);
const picked = scored[0]?.score > 0 ? scored[0].img : (free.find((i) => !i.keywords.includes("メンズ")) ?? free[0]);
if (picked) {
  const hit = picked.keywords.filter((k) => postText.includes(k)).slice(0, 2);
  post.eyecatch = { url: picked.file, width: picked.width, height: picked.height };
  post.eyecatchAlt = picked.alt ?? (hit.length ? `${hit.join("・")}のヘアスタイル` : "iLe のヘアカラースタイル");
}
const remainingImages = Math.max(0, free.length - (picked ? 1 : 0));
console.log(`generate-post: eyecatch = ${post.eyecatch?.url ?? "(なし)"} / remaining images = ${remainingImages}`);
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `remaining_images=${remainingImages}\n`);
}
if (!picked) {
  // 🔴 画像プールが尽きた。記事は出すが、気づけるように警告する
  //    （シード切れと同じ考え方: 黙って「画像なし」を増やさない）
  console.log("generate-post: IMAGE POOL EXHAUSTED — 記事は作ったが、付けられる写真が無い。");
}

store.push(post);
writeFileSync(STORE, JSON.stringify(store, null, 2) + "\n");
console.log(`generate-post: wrote "${post.title}" → /journal/${slug} (${store.length} generated posts total)`);
