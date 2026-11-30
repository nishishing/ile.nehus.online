// 日本語のコラムを、海外向けの記事（英語・繁体字・韓国語）に書き直す（2026-11-30 オーナー OK「残りの9本もその流れでお願いします！」）。
//
// - 置き場と形は src/data/global/articles/README.md（海外サイト担当）。1言語1ファイル <slug>.<locale>.json
// - そのまま訳さず、その言語で実際に検索される言い方に合わせて書き直す。軸は「黒髪・アジアの髪をきれいに明るくする知識」
// - AI による概要向け（オーナー 11/30「海外のGoogle Overviewも、うちの情報が取っていきましょう！」）:
//   見出しは検索の問いの形／各節の1段落目で先に答える／faq 3〜5問
// - 見本は公開済みの mens-balayage-order-guide.<locale>.json（言い回しは海外サイト担当が確認済み）
// - 1本でも検査に落ちたら、その言語は書かずに続ける。最後に件数とトークン数を出す
// - 公開はしない。translate-posts.yml が build と validate を通したらブランチを作る（PR は担当が作り、オーナーが画面を見てからマージ）
//
// 使い方: TRANSLATE_SLUGS=a,b TRANSLATE_LOCALES=en,zh-tw,ko ANTHROPIC_API_KEY=… node scripts/translate-post.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const DIR = join(ROOT, "src/data/global/articles");
const STORE = join(ROOT, "src/data/blog-generated.json");
const BRIEF = join(ROOT, "scripts/brand-brief.md");
const EXAMPLE_SLUG = "mens-balayage-order-guide";
const MODEL = "claude-opus-5-5";
const SLUGS = (process.env.TRANSLATE_SLUGS || "").split(",").map((s) => s.trim()).filter(Boolean);
const LOCALES = (process.env.TRANSLATE_LOCALES || "en,zh-tw,ko").split(",").map((s) => s.trim()).filter(Boolean);
const LANG = {
  en: "English (for readers in the US, UK, India, Southeast Asia — anyone searching in English)",
  "zh-tw": "Traditional Chinese as used in Taiwan (台灣華語。台灣的美髮用語：設計師、漂髮、雙氧乳、挑染、手刷染、狼尾頭 など)",
  ko: "Korean as used in South Korea (한국 미용실에서 쓰는 말: 탈색, 투블럭, 흑염, 섀도 루트, 가운데 가르마 등)",
};

// 🔴 使わない言い方（オーナー決定 2026-10-14・2026-08-05）。訳の各言語の言い方も入れる（2026-11-30 #215 で入れてしまった反省）
const banned =
  /開発元|10段階|ミリ単位|パーソナル減力|減力|10[- ]?(level|step|grade)|10\s*個?等級|10\s*단계|감력|personal reduction|personal lift|個人化|manufacturer|製造商|제조사|開發者|개발자|developer of|developed by/i;
// 過酸化水素（オキシ）の話そのものはブリーチの一般知識なので止めない。止めるのは「濃度を（細かく）調整する」という iLe のやり方の言い方だけ
// （2026-11-30 1回目の run 46435814564 で語そのものを止めて 23/27 が落ちた）
const oxyAdjust =
  /(adjust|fine-?tun|calibrat|vary|varie|tailor)\w*[^.!?]{0,30}(concentration|strength|percentage)[^.!?]{0,20}(peroxide|developer)|(adjust|fine-?tun|calibrat|vary|varie|tailor)\w*[^.!?]{0,60}(peroxide|developer)[^.!?]{0,30}(concentration|strength|percentage)|(peroxide|developer)[^.!?]{0,20}(concentration|strength)[^.!?]{0,40}(adjust|fine-?tun|calibrat|tailor)|調整[^。]{0,20}(雙氧乳|過氧化氫)[^。]{0,10}(濃度|強度)|(雙氧乳|過氧化氫)[^。]{0,10}(濃度|強度)[^。]{0,20}調整|(산화제|과산화수소)[^.]{0,20}(농도|세기)[^.]{0,20}(조절|조정)/i;
// 表記は Effect Bleach だけ（大文字小文字を区別して見る）
const badSpelling = /EffectBleach|Effect bleach|effect Bleach|EFFECT BLEACH/;
// 比べる言い方・言い切り（根拠が無い）
// 「best」単独は「what works best」など普通の言い方で出るので、店・人・技術を比べる形だけ止める（2026-11-30 run 46439587779）
const hype = /\b(the best (hair )?(salon|colou?rist|stylist|bleach|technique|method)s?|best (hair )?salons?|No\.?\s?1|#1|number one|guarantee[ds]?|100%)\b|最好的|最強|第一名|保證|최고의|1위|보장/i;
// 金額・時間
const moneyTime =
  /(¥|\$|NT\$|円|yen|원(?=\s|[.,)]|$)|[0-9]+\s*(minutes?|mins?|hours?|hrs?|分鐘|小時|분|시간))/i;
const allowedNames = /Motoki Sakai|Ryo Nishimura|酒井元樹|西村涼|사카이 모토키|니시무라 료/g;

const schema = {
  type: "object",
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    lead: { type: "string" },
    sections: {
      type: "array",
      items: {
        type: "object",
        properties: { h: { type: "string" }, p: { type: "array", items: { type: "string" } } },
        required: ["h", "p"],
        additionalProperties: false,
      },
    },
    faq: {
      type: "array",
      items: {
        type: "object",
        properties: { q: { type: "string" }, a: { type: "string" } },
        required: ["q", "a"],
        additionalProperties: false,
      },
    },
  },
  required: ["title", "description", "lead", "sections", "faq"],
  additionalProperties: false,
};

function check(post, a) {
  if (!a.title || a.title.length > 110) return `title length ${a.title?.length}`;
  if (!a.description || a.description.length < 40 || a.description.length > 240) return `description length ${a.description?.length}`;
  if (!Array.isArray(a.sections) || a.sections.length < 5 || a.sections.length > 11) return `sections ${a.sections?.length}`;
  if (!Array.isArray(a.faq) || a.faq.length < 3 || a.faq.length > 5) return `faq ${a.faq?.length}`;
  const questions = a.sections.filter((s) => /[?？]\s*$/.test(s.h)).length;
  if (questions < Math.ceil(a.sections.length / 2)) return `headings are not question-shaped (${questions}/${a.sections.length})`;
  for (const s of a.sections) if (!s.p?.length || s.p.some((p) => !p.trim())) return `empty paragraph in: ${s.h}`;
  const all = [a.title, a.description, a.lead, ...a.sections.flatMap((s) => [s.h, ...s.p]), ...a.faq.flatMap((f) => [f.q, f.a])].join("\n");
  let m;
  if ((m = all.match(banned))) return `banned expression: ${m[0]}`;
  if ((m = all.match(oxyAdjust))) return `oxy-concentration adjusting (owner decision 2026-10-14): ${m[0].slice(0, 60)}`;
  if ((m = all.match(badSpelling))) return `spelling: ${m[0]}`;
  if ((m = all.match(hype))) return `hype/comparative: ${m[0]}`;
  if ((m = all.match(moneyTime))) return `money/time: ${m[0]}`;
  if (/https?:\/\/|\/journal\/|\]\(/.test(all)) return "contains a link or path";
  // 数字は元の記事にある数字と、4（店）・2（共同代表）・2020/2021 だけ
  const srcDigits = new Set(((post.body || "") + (post.title || "")).replace(/<[^>]+>/g, "").match(/[0-9０-９]+/g) || []);
  for (const d of ["0", "1", "2", "3", "4", "5", "2020", "2021"]) srcDigits.add(d);
  for (const d of all.replace(allowedNames, "").match(/[0-9]+/g) || []) if (!srcDigits.has(d)) return `new number: ${d}`;
  return null;
}

// 検査の自己確認: 公開済みの訳（言い回し確認済み）が検査を通るか。TRANSLATE_SELFTEST=1 node scripts/translate-post.mjs
if (process.env.TRANSLATE_SELFTEST) {
  const src = JSON.parse(readFileSync(STORE, "utf8")).find((p) => p.slug === EXAMPLE_SLUG);
  let bad = 0;
  for (const loc of ["en", "zh-tw", "ko"]) {
    const err = check(src, JSON.parse(readFileSync(join(DIR, `${EXAMPLE_SLUG}.${loc}.json`), "utf8")));
    console.log(`selftest ${loc}: ${err ?? "ok"}`);
    if (err) bad += 1;
  }
  process.exit(bad ? 1 : 0);
}

if (!SLUGS.length) {
  console.error("translate-post: TRANSLATE_SLUGS is empty");
  process.exit(1);
}
if (!process.env.ANTHROPIC_API_KEY) {
  console.error("translate-post: ANTHROPIC_API_KEY is not set");
  process.exit(1);
}
const { default: Anthropic } = await import("@anthropic-ai/sdk");
const client = new Anthropic();
const brief = readFileSync(BRIEF, "utf8");
const store = JSON.parse(readFileSync(STORE, "utf8"));
const bySlug = new Map(store.map((p) => [p.slug, p]));
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // JST

const RULES = `You turn iLe's Japanese hair-colour columns into articles for readers outside Japan.

Facts: use ONLY the facts in the brand brief and in the Japanese source article. Overseas wording that is already fixed:
- Effect Bleach (always this spelling) = "a bleach method conceived by our co-representatives Motoki Sakai and Ryo Nishimura, who also supervised its development into a product". Never say iLe developed, makes or manufactures it.
- How iLe bleaches: "the stylist adjusts the chemicals while looking at the hair's condition and history, aiming to keep the core of the hair as much as possible". NEVER mention a 10-level diagnosis, "personal reduction"/減力, or adjusting peroxide concentration — the owner removed these.
- iLe has four salons in Harajuku (Tokyo), Nagoya and Nagaoka. Bookings: Hot Pepper Beauty (our booking guide explains each screen). Irida = iLe's own hair care brand, sold at our salons. Never describe what Irida products do (no efficacy, no ingredients' effects).
- Never write prices, amounts, durations in minutes/hours, statistics, awards, or comparisons like "best"/"No.1". Never promise results ("no damage", "guaranteed"); damage can be reduced, never removed.
- No links or URLs in the text (the page adds navigation itself). Plain text only, no Markdown.

How to write:
- Do not translate line by line. Rewrite for how people in that language actually search, keeping every idea of the source. You may add general hair-colour knowledge, especially what matters for dark / black / Asian hair (it usually passes through red and orange tones when lightened; cool tones need enough lift first) — but no new facts about iLe.
- For Google AI Overviews: section headings are natural search questions ending with "?" (or "？"). The FIRST paragraph of every section answers that question directly in one or two short, self-contained sentences; details follow.
- 6–10 sections. lead = 2–3 sentences that answer the title and end with "Supervised by Motoki Sakai and Ryo Nishimura, co-representatives of iLe." (in the target language, same names as the example).
- faq: 3–5 questions people really search in that language; each answer 2–3 sentences that answer directly; no prices or times.
- description: one or two sentences for the search result snippet.
- Follow the example article's tone, terminology and name spellings for the same language.`;

let ok = 0;
let inTok = 0;
let outTok = 0;
const skipped = [];
for (const slug of SLUGS) {
  const post = bySlug.get(slug);
  if (!post) {
    skipped.push(`${slug}: no such column`);
    continue;
  }
  for (const loc of LOCALES) {
    const out = join(DIR, `${slug}.${loc}.json`);
    if (existsSync(out)) {
      skipped.push(`${slug}.${loc}: already exists`);
      continue;
    }
    const example = readFileSync(join(DIR, `${EXAMPLE_SLUG}.${loc}.json`), "utf8");
    for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await client.messages.create({
        model: MODEL,
        max_tokens: 16000,
        thinking: { type: "adaptive" },
        output_config: { effort: "medium", format: { type: "json_schema", schema } },
        system: [
          { type: "text", text: brief },
          { type: "text", text: RULES, cache_control: { type: "ephemeral" } },
        ],
        messages: [
          {
            role: "user",
            content:
              `Target language: ${LANG[loc]}\n\n` +
              `Example article in this language (already published and reviewed — match its style and terms, not its topic):\n${example}\n\n` +
              `Japanese source column:\nTitle: ${post.title}\nKeywords: ${(post.keywords || []).join(", ")}\n` +
              `FAQ: ${JSON.stringify(post.faq ?? [])}\nBody (HTML):\n${post.body}`,
          },
        ],
      });
      inTok += (res.usage?.input_tokens || 0) + (res.usage?.cache_read_input_tokens || 0) + (res.usage?.cache_creation_input_tokens || 0);
      outTok += res.usage?.output_tokens || 0;
      if (res.stop_reason !== "end_turn") throw new Error(`stop_reason ${res.stop_reason}`);
      const a = JSON.parse(res.content.find((b) => b.type === "text")?.text ?? "");
      const err = check(post, a);
      if (err) {
        if (attempt < 2) {
          console.log(`translate-post: retry ${slug}.${loc} (${err})`);
          continue;
        }
        skipped.push(`${slug}.${loc}: ${err}`);
        break;
      }
      const doc = {
        sourceSlug: slug,
        publishedAt: today,
        title: a.title.trim(),
        description: a.description.trim(),
        lead: a.lead.trim(),
        sections: a.sections.map((s) => ({ h: s.h.trim(), p: s.p.map((p) => p.trim()) })),
        faq: a.faq.map((f) => ({ q: f.q.trim(), a: f.a.trim() })),
      };
      writeFileSync(out, JSON.stringify(doc, null, 2) + "\n");
      ok += 1;
      console.log(`translate-post: ✓ ${slug}.${loc}`);
      break;
    } catch (e) {
      if (attempt < 2) continue;
      skipped.push(`${slug}.${loc}: ${String(e).slice(0, 160)}`);
    }
    }
  }
}
console.log(`translate-post: wrote ${ok} / ${SLUGS.length * LOCALES.length}`);
console.log(`translate-post: tokens in=${inTok} out=${outTok}`);
if (skipped.length) console.log("translate-post: skipped\n  " + skipped.join("\n  "));
