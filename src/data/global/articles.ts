/**
 * 海外向けの小さな多言語サイトの記事（「日本の美容師から見た日本」）。
 *
 * 🔴 原文は ja。訳は ja から作る。事実（店・価格・商品）は確定ファクト集だけ。
 *    日本一般の話は、言い切れることだけを書く（店ごとに違うことは「〜のことが多い」と書くか書かない）。
 * 🔴 商品名と効能は書かない（薬機法）。
 * 言語がそろっていない記事は、その言語のページを作らない（i18n に無い言語は出さない）。
 */
import { LOCALES, READY_LOCALES, localePath, type GlobalLocale } from "./locales";

export interface ArticleBody {
  title: string;
  description: string;
  lead: string;
  sections: { h: string; p: string[] }[];
  /** よくある質問（あれば記事の末尾に出し、FAQPage の構造化データにも入れる） */
  faq?: { q: string; a: string }[];
}

export interface GlobalArticle {
  slug: string;
  publishedAt: string; // YYYY-MM-DD (JST)
  updatedAt?: string; // YYYY-MM-DD (JST)
  /**
   * 日本語コラム（/journal/<sourceSlug>）を元にした記事（2026-11-30 オーナー OK）。
   * この記事の日本語版は /ja/journal ではなく /journal/<sourceSlug>（重複を作らない・決定ログ 428b15ad-990a-8160-889e-c76da02ecbb0）。
   */
  sourceSlug?: string;
  i18n: Partial<Record<GlobalLocale, ArticleBody>>;
}

const NATIVE_ARTICLES: readonly GlobalArticle[] = [
  {
    slug: "first-salon-visit-in-japan",
    publishedAt: "2026-11-30",
    i18n: {
      ja: {
        title: "日本で初めて美容室に行く前に知っておくこと",
        description:
          "海外から来て日本の美容室に行く方へ。予約・メニューの選び方・持っていくもの・時間・チップまで、東京・原宿の美容師がまとめました。",
        lead: "日本の美容室に初めて行くときに、知っておくと安心なことを、東京・原宿の美容室 iLe の美容師がまとめました。",
        sections: [
          {
            h: "1. 予約してから行く",
            p: [
              "日本の美容室は、予約してから行くのが一般的です。予約サイトのホットペッパービューティーで、空いている日時を見て予約できます。",
              "サイトは日本語だけです。iLe の予約のしかたのページで、画面ごとに説明しています。",
            ],
          },
          {
            h: "2. 「新規」のクーポンを選ぶ",
            p: [
              "ホットペッパービューティーのクーポンには「新規」（初めて来店）・「再来」（2回目以降）・「全員」の印があります。初めての店では「新規」か「全員」を選びます。",
            ],
          },
          {
            h: "3. なりたい髪型の写真を持っていく",
            p: [
              "言葉が通じにくくても、写真があれば伝わります。なりたい色や形の写真を、スマートフォンに何枚か入れておきましょう。",
            ],
          },
          {
            h: "4. これまでの髪の履歴を伝える",
            p: [
              "ブリーチ・カラー・パーマ・縮毛矯正をいつしたかは、仕上がりと髪への負担に関わります。分かる範囲で伝えてください。翻訳アプリに書いておくと便利です。",
            ],
          },
          {
            h: "5. 時間に余裕をもつ",
            p: [
              "ブリーチやハイトーンカラーは数時間かかることがよくあります。予約画面に出る所要時間の目安を見て、その後の予定に余裕をもたせましょう。",
            ],
          },
          {
            h: "6. チップはいらない",
            p: ["日本では、チップを渡す習慣はありません。表示された料金を支払えば大丈夫です。"],
          },
        ],
      },
      en: {
        title: "Before Your First Hair Salon Visit in Japan",
        description:
          "Visiting a hair salon in Japan for the first time? Booking, choosing a menu, what to bring, how long it takes and tipping — from stylists in Harajuku, Tokyo.",
        lead: "A few things that make your first visit to a hair salon in Japan easier, from the stylists at iLe in Harajuku, Tokyo.",
        sections: [
          {
            h: "1. Book before you go",
            p: [
              "In Japan, people usually book a hair salon in advance. On Hot Pepper Beauty, a salon booking site, you can see open dates and times and book.",
              "The site is in Japanese only. Our booking guide explains each screen.",
            ],
          },
          {
            h: "2. Choose a 「新規」 coupon",
            p: [
              "Coupons on Hot Pepper Beauty are marked 「新規」 (first visit), 「再来」 (returning guests) or 「全員」 (everyone). At a salon you have not been to before, choose 「新規」 or 「全員」.",
            ],
          },
          {
            h: "3. Bring photos of the style you want",
            p: [
              "Even when words are hard, a photo gets the idea across. Save a few photos of the colour and shape you want on your phone.",
            ],
          },
          {
            h: "4. Tell us your hair history",
            p: [
              "When you last had bleach, colour, a perm or straightening affects both the result and how much strain the hair takes. Tell us as much as you know — writing it in a translation app in advance makes this easy.",
            ],
          },
          {
            h: "5. Leave plenty of time",
            p: [
              "Bleach and high-tone colour often take several hours. Check the estimated time shown on the booking page, and keep your plans after the appointment flexible.",
            ],
          },
          {
            h: "6. No tipping",
            p: ["Tipping is not customary in Japan. You simply pay the price shown."],
          },
        ],
      },
      ko: {
        title: "일본에서 처음 미용실에 가기 전에 알아 둘 것",
        description:
          "일본 미용실에 처음 가시나요? 예약, 메뉴 고르기, 챙겨 갈 것, 걸리는 시간, 팁까지 — 도쿄 하라주쿠의 미용사가 정리했습니다.",
        lead: "일본 미용실에 처음 갈 때 알아 두면 안심이 되는 것들을, 도쿄 하라주쿠의 미용실 iLe 미용사가 정리했습니다.",
        sections: [
          {
            h: "1. 예약하고 가기",
            p: [
              "일본에서는 미용실을 미리 예약하고 가는 것이 일반적입니다. 미용실 예약 사이트 Hot Pepper Beauty에서 비어 있는 날짜와 시간을 보고 예약할 수 있습니다.",
              "사이트는 일본어로만 되어 있습니다. iLe 예약 방법 페이지에서 화면마다 설명합니다.",
            ],
          },
          {
            h: "2. 「新規」 쿠폰 고르기",
            p: [
              "Hot Pepper Beauty 쿠폰에는 「新規」(첫 방문), 「再来」(재방문), 「全員」(모두) 표시가 있습니다. 처음 가는 미용실이라면 「新規」나 「全員」을 고르세요.",
            ],
          },
          {
            h: "3. 원하는 헤어스타일 사진 가져가기",
            p: ["말이 잘 통하지 않아도 사진이 있으면 전달됩니다. 원하는 컬러와 스타일 사진을 스마트폰에 몇 장 저장해 두세요."],
          },
          {
            h: "4. 지금까지의 모발 이력 알려 주기",
            p: [
              "블리치, 컬러, 펌, 매직을 언제 했는지는 결과와 모발 부담에 영향을 줍니다. 아는 만큼 알려 주세요. 번역 앱에 미리 적어 두면 편합니다.",
            ],
          },
          {
            h: "5. 시간 여유 두기",
            p: ["블리치와 하이톤 컬러는 몇 시간이 걸리는 경우가 많습니다. 예약 화면에 나오는 예상 소요 시간을 보고, 이후 일정에 여유를 두세요."],
          },
          { h: "6. 팁은 필요 없음", p: ["일본에는 팁을 주는 문화가 없습니다. 표시된 요금만 내면 됩니다."] },
        ],
      },
      hi: {
        title: "जापान में पहली बार हेयर सैलून जाने से पहले",
        description:
          "जापान में पहली बार हेयर सैलून जा रहे हैं? बुकिंग, मेन्यू चुनना, क्या साथ लाएँ, कितना समय लगता है और टिप — हाराजुकु, टोक्यो के स्टाइलिस्टों की ओर से।",
        lead: "जापान में पहली बार हेयर सैलून जाना आसान बनाने वाली कुछ बातें, हाराजुकु, टोक्यो के सैलून iLe के स्टाइलिस्टों की ओर से।",
        sections: [
          {
            h: "1. जाने से पहले बुक करें",
            p: [
              "जापान में लोग आम तौर पर हेयर सैलून पहले से बुक करते हैं। सैलून बुकिंग साइट Hot Pepper Beauty पर आप खाली तारीखें और समय देखकर बुक कर सकते हैं।",
              "साइट सिर्फ़ जापानी में है। हमारी बुकिंग गाइड हर स्क्रीन समझाती है।",
            ],
          },
          {
            h: "2. 「新規」 कूपन चुनें",
            p: [
              "Hot Pepper Beauty के कूपन पर 「新規」 (पहली बार), 「再来」 (दोबारा आने वाले) या 「全員」 (सभी के लिए) लिखा होता है। जिस सैलून में पहले नहीं गए, वहाँ 「新規」 या 「全員」 चुनें।",
            ],
          },
          {
            h: "3. जो स्टाइल चाहिए उसकी तस्वीरें लाएँ",
            p: ["शब्द मुश्किल हों तब भी तस्वीर से बात समझ आ जाती है। जो रंग और आकार चाहिए उसकी कुछ तस्वीरें फ़ोन में रख लें।"],
          },
          {
            h: "4. अपने बालों का इतिहास बताएँ",
            p: [
              "आपने आख़िरी बार कब ब्लीच, कलर, पर्म या स्ट्रेटनिंग करवाई थी — इसका असर नतीजे पर भी पड़ता है और बालों पर पड़ने वाले दबाव पर भी। जितना पता हो, बताएँ। पहले से अनुवाद ऐप में लिख लेना आसान रहता है।",
            ],
          },
          {
            h: "5. पर्याप्त समय रखें",
            p: ["ब्लीच और हाई-टोन कलर में अक्सर कई घंटे लगते हैं। बुकिंग पेज पर दिखाया गया अनुमानित समय देखें और बाद की योजनाओं में गुंजाइश रखें।"],
          },
          { h: "6. टिप की ज़रूरत नहीं", p: ["जापान में टिप देने का रिवाज़ नहीं है। बस दिखाई गई कीमत चुकाएँ।"] },
        ],
      },
      "zh-cn": {
        title: "第一次在日本去美发沙龙之前要知道的事",
        description: "第一次在日本去美发沙龙吗？预约、选套餐、要带什么、需要多久、要不要给小费——东京原宿的美发师为你整理。",
        lead: "第一次在日本去美发沙龙时，知道这些会更安心。由东京原宿美发沙龙 iLe 的美发师整理。",
        sections: [
          {
            h: "1. 先预约再去",
            p: [
              "在日本，去美发沙龙通常要提前预约。在美发预约网站 Hot Pepper Beauty 上，可以查看空闲的日期与时间并预约。",
              "网站只有日文。我们的预约方式页面会说明每个页面。",
            ],
          },
          {
            h: "2. 选择「新規」优惠券",
            p: [
              "Hot Pepper Beauty 的优惠券会标有「新規」（首次到店）、「再来」（再次到店）或「全員」（所有人）。第一次去的店，请选「新規」或「全員」。",
            ],
          },
          { h: "3. 带上想要的发型照片", p: ["就算语言不太通，有照片就能传达。把想要的发色和发型照片在手机里存几张吧。"] },
          {
            h: "4. 告诉发型师你的头发记录",
            p: ["什么时候漂过、染过、烫过或做过拉直，会影响效果与头发的负担。请尽量告诉我们——提前写在翻译 App 里会很方便。"],
          },
          { h: "5. 预留充足的时间", p: ["漂发与高明度染发通常需要几个小时。请参考预约页面上标示的所需时间，之后的行程也安排得宽松一些。"] },
          { h: "6. 不需要小费", p: ["日本没有给小费的习惯。支付标示的金额就可以了。"] },
        ],
      },
      "zh-tw": {
        title: "第一次在日本上美髮沙龍之前要知道的事",
        description:
          "第一次在日本上美髮沙龍嗎？預約、選方案、要帶什麼、需要多久、要不要給小費——東京原宿的美髮師為你整理。",
        lead: "第一次在日本上美髮沙龍時，知道這些會更安心。由東京原宿美髮沙龍 iLe 的美髮師整理。",
        sections: [
          {
            h: "1. 先預約再去",
            p: [
              "在日本，去美髮沙龍通常會事先預約。在美髮預約網站 Hot Pepper Beauty 上，可以查看空檔的日期與時間並預約。",
              "網站只有日文。我們的預約方式頁面會說明每個畫面。",
            ],
          },
          {
            h: "2. 選擇「新規」的優惠券",
            p: [
              "Hot Pepper Beauty 的優惠券會標示「新規」（初次來店）、「再来」（再次來店）或「全員」（所有人）。第一次去的店，請選「新規」或「全員」。",
            ],
          },
          {
            h: "3. 帶著想要的髮型照片",
            p: ["就算語言不太通，有照片就能傳達。把想要的髮色和髮型照片存幾張在手機裡吧。"],
          },
          {
            h: "4. 告訴設計師你的頭髮紀錄",
            p: [
              "什麼時候漂過、染過、燙過或做過離子燙，會影響成果與頭髮的負擔。請盡量告訴我們——事先寫在翻譯 App 裡會很方便。",
            ],
          },
          {
            h: "5. 預留充足的時間",
            p: ["漂髮與高明度染髮通常需要好幾個小時。請參考預約頁面上標示的所需時間，之後的行程也安排得寬鬆一些。"],
          },
          {
            h: "6. 不需要小費",
            p: ["日本沒有給小費的習慣。支付標示的金額就可以了。"],
          },
        ],
      },
    },
  },
];

/**
 * 日本語コラムを元にした記事は JSON で置く（iLe HP担当が生成・検査して出す）。
 *   src/data/global/articles/<slug>.<locale>.json
 *   { "sourceSlug": "<slug>", "publishedAt": "YYYY-MM-DD", "updatedAt"?: "YYYY-MM-DD",
 *     "title", "description", "lead", "sections": [{ "h", "p": [] }], "faq"?: [{ "q", "a" }] }
 * - <slug> は元の日本語コラムと同じ（/en/journal/<slug> ⇔ /journal/<slug>）
 * - ja は置かない（日本語版は /journal/<slug>）
 * - 形が違えばビルドを止める（壊れたまま出さない）
 */
const files = import.meta.glob<Record<string, unknown>>("./articles/*.json", { eager: true, import: "default" });

const isStr = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function loadJsonArticles(): GlobalArticle[] {
  const bySlug = new Map<string, GlobalArticle>();
  for (const [path, raw] of Object.entries(files)) {
    const name = path.split("/").pop()!.replace(/\.json$/, "");
    const dot = name.lastIndexOf(".");
    const slug = name.slice(0, dot);
    const locale = name.slice(dot + 1) as GlobalLocale;
    const bad = (why: string) => new Error(`global article ${path}: ${why}`);
    if (dot <= 0) throw bad("file name must be <slug>.<locale>.json");
    if (!LOCALES.some((l) => l.code === locale)) throw bad(`unknown locale "${locale}"`);
    if (locale === "ja") throw bad("ja is /journal/<slug>; do not add a ja file");
    const d = raw as Record<string, unknown>;
    if (d.sourceSlug !== slug) throw bad(`sourceSlug must equal "${slug}"`);
    if (!isStr(d.publishedAt) || !DATE.test(d.publishedAt)) throw bad("publishedAt must be YYYY-MM-DD");
    if (d.updatedAt !== undefined && (!isStr(d.updatedAt) || !DATE.test(d.updatedAt))) throw bad("updatedAt must be YYYY-MM-DD");
    for (const k of ["title", "description", "lead"]) if (!isStr(d[k])) throw bad(`${k} is empty`);
    const sections = d.sections as { h?: unknown; p?: unknown }[];
    if (!Array.isArray(sections) || sections.length === 0) throw bad("sections is empty");
    for (const sec of sections) {
      if (!isStr(sec.h) || !Array.isArray(sec.p) || sec.p.length === 0 || !sec.p.every(isStr)) throw bad("each section needs h and p[]");
    }
    const faq = d.faq as { q?: unknown; a?: unknown }[] | undefined;
    if (faq !== undefined && (!Array.isArray(faq) || !faq.every((f) => isStr(f.q) && isStr(f.a)))) throw bad("faq needs q and a");

    const a = bySlug.get(slug) ?? { slug, sourceSlug: slug, publishedAt: d.publishedAt, i18n: {} };
    if (a.publishedAt !== d.publishedAt) throw bad("publishedAt differs between languages");
    if (isStr(d.updatedAt) && (!a.updatedAt || d.updatedAt > a.updatedAt)) a.updatedAt = d.updatedAt;
    a.i18n[locale] = {
      title: d.title as string,
      description: d.description as string,
      lead: d.lead as string,
      sections: sections as ArticleBody["sections"],
      faq: faq as ArticleBody["faq"],
    };
    bySlug.set(slug, a);
  }
  for (const n of NATIVE_ARTICLES) if (bySlug.has(n.slug)) throw new Error(`global article slug "${n.slug}" is used twice`);
  return [...bySlug.values()];
}

/**
 * サイトで使わない言い方（オーナー決定 2026-10-14「10段階の診断」「ミリ単位の調整」「パーソナル減力」）。
 * ファクト集 §3 には残っているが、サイトには書かない。各言語の言い換えも含めて、見つけたらビルドを止める。
 * 2026-11-30 に #215 で3言語に入ったまま本番に出た（生成の検査も言い回しの確認もすり抜けた）ため、ここで止める。
 */
const BANNED: readonly RegExp[] = [
  /減力|감력|personal\s*(lift|reduction)|個人化減力|个性化减力/i,
  /10\s*段階|10\s*단계|10\s*(個)?(等級|階段|级|級)|\b(10|ten)[-\s]?(level|step|stage|grade)s?\b/i,
  /ミリ単位|밀리\s*단위|毫米|millimet(er|re)[-\s]?(level|precision)/i,
];

function checkBanned(all: readonly GlobalArticle[]) {
  for (const a of all) {
    for (const [code, body] of Object.entries(a.i18n)) {
      if (!body) continue;
      const text = JSON.stringify(body);
      for (const re of BANNED) {
        const m = text.match(re);
        if (m) throw new Error(`global article ${a.slug}.${code}: banned phrase "${m[0]}" (owner decision 2026-10-14)`);
      }
    }
  }
}

export const GLOBAL_ARTICLES: readonly GlobalArticle[] = [...NATIVE_ARTICLES, ...loadJsonArticles()];
checkBanned(GLOBAL_ARTICLES);

/** その言語の記事の URL（日本語コラム元の記事の ja は /journal/<slug>） */
export function articlePath(a: GlobalArticle, code: GlobalLocale): string {
  if (code === "ja" && a.sourceSlug) return `/journal/${a.sourceSlug}`;
  return localePath(code, `/journal/${a.slug}`);
}

/** この記事が読める言語（公開中の言語のうち） */
export function articleLocales(a: GlobalArticle): GlobalLocale[] {
  return READY_LOCALES.filter((l) => a.i18n[l.code] || (l.code === "ja" && a.sourceSlug)).map((l) => l.code);
}

export function articlesFor(locale: GlobalLocale) {
  return GLOBAL_ARTICLES.filter((a) => a.i18n[locale])
    .map((a) => ({ ...a, body: a.i18n[locale]! }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
