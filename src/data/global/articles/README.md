# 日本語コラムを元にした海外向け記事（JSON）

2026-11-30 オーナー OK（「OK、それでお願いします！」）。生成と検査は iLe HP担当、読み込みと置き方は 04 海外サイト担当。

- ファイル名: `<slug>.<locale>.json`（`<slug>` は元の日本語コラムと同じ。locale は en / zh-tw / ko / hi / zh-cn）
- `ja` は置かない。日本語版は今ある `/journal/<slug>`（hreflang の組の日本語側）
- 形: `{ "sourceSlug", "publishedAt": "YYYY-MM-DD", "updatedAt"?, "title", "description", "lead", "sections": [{ "h", "p": [] }], "faq"?: [{ "q", "a" }] }`
- 形が違うとビルドが止まる（`src/data/global/articles.ts` の `loadJsonArticles`）
- 🔴 事実は確定ファクト集だけ・料金と時間は書かない・商品の効能は書かない（薬機法）
- 🔴 「10段階の診断」「ミリ単位の調整」「パーソナル減力」とその訳は書かない（「オキシの濃度を細かく調整」も同じ扱い）（オーナー決定 2026-10-14）。見つけるとビルドが止まる（`BANNED`）
- AI による概要（AI Overview）に引用されやすいよう、各見出しの最初の段落で問いに先に答える（オーナー 11/30「海外のGoogle Overviewも、うちの情報が取っていきましょう！」）
