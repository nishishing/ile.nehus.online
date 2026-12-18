/**
 * 採用（/recruit と店舗別の求人ページ /recruit/[slug]）で使う値。
 *
 * 店舗別の求人ページ（LLMO 確定施策⑪・2026-12-18）:
 *   /recruit/harajuku（iLe. 原宿本店）・/recruit/harajuku-plus（iLe.＋）
 *   /recruit/nagoya（iLe. nagoya）・/recruit/nagaoka（iLe. nagaoka）
 * 「学べること」は検索で別のページとして読まれるよう、店ごとに書き分ける（同じ文を使い回さない）。
 * 書いてよいのは確定した事実だけ。講習の回数・デビューまでの目安・指導の担当は未確認なので載せていない。
 */

// 応募の窓口（オーナー 2026-11-22）: 新卒＝新卒採用の LINE、中途（スタイリスト・アシスタント）＝中途採用の LINE。
// 中途はオーナーから管理画面の URL（manager.line.biz/account/@685cqoby）で届いたので、
// 誰でも開ける友だち追加の URL（line.me/R/ti/p/@685cqoby）にしている。
export const lineNewGrad = "https://lin.ee/uLbyK5P";
export const lineCareer = "https://line.me/R/ti/p/@685cqoby";

/** 中途のアシスタントの給与（/recruit の表と同じ・2026年10月分からの基本給） */
export const assistantPay = {
  tokyo: "基本給 22万円＋歩合 20〜50%（年次と技術売上による）",
  nagoya: "基本給 20.75万円＋歩合 20〜50%（年次と技術売上による）",
  nagaoka: "基本給 20万円＋歩合 20〜50%（年次と技術売上による）",
} as const;

/** スタイリストの歩合（/recruit の表と同じ） */
export const stylistTiers = {
  tokyoNagoya: [
    { range: "月技術売上 100万以下", rate: "技術売上 30% ＋ 店販 10%" },
    { range: "100万以上", rate: "技術売上 35% ＋ 店販 10%" },
    { range: "200万以上", rate: "技術売上 40% ＋ 店販 10%" },
  ],
  nagaoka: [
    { range: "月技術売上 80万以下", rate: "技術売上 30% ＋ 店販 10%" },
    { range: "80万以上", rate: "技術売上 35% ＋ 店販 10%" },
    { range: "120万以上", rate: "技術売上 38% ＋ 店販 10%" },
    { range: "150万以上", rate: "技術売上 40% ＋ 店販 10%" },
  ],
} as const;

export const recruitBenefits = [
  "国民健康保険",
  "厚生年金",
  "店販手当あり",
  "夏季冬季休暇あり",
  "土日休みあり",
  "交通費支給",
  "セミナー・ヘアショー",
  "業界誌・雑誌撮影",
  "国内外出張あり",
  "SNS教育",
  "格安携帯",
  "引っ越し手当",
] as const;

export const recruitHolidays = ["月8〜10日休み", "夏季冬季休暇あり", "有給あり"] as const;

export type StoreRecruit = {
  /** URL の末尾（/recruit/<path>） */
  path: string;
  /** src/data/salons.ts の slug */
  salonSlug: string;
  /** 店の呼び名（本文用） */
  storeLabel: string;
  /** 地域の呼び名（本文用） */
  areaLabel: string;
  title: string;
  h1: string;
  description: string;
  /** 「○○で学べること」 */
  learn: { heading: string; lead: string; points: { title: string; body: string }[] };
  payArea: "tokyo" | "nagoya" | "nagaoka";
  /** 新卒を受け付けているか（2026-11-22 オーナー: 新卒は長岡だけ募集中） */
  newGradOpen: boolean;
  /** サロン見学ができるか（2026-12-18 オーナー「見学は東京だけやっていない！」＝名古屋・長岡だけ） */
  tourOpen: boolean;
};

export const storeRecruits: readonly StoreRecruit[] = [
  {
    path: "harajuku",
    salonSlug: "harajuku-a",
    storeLabel: "iLe. 原宿本店",
    areaLabel: "原宿",
    title: "原宿の美容師求人｜エフェクトブリーチを学ぶ｜iLe. 原宿本店",
    h1: "原宿の美容師求人｜iLe. 原宿本店の採用情報",
    description:
      "原宿・明治神宮前の美容室 iLe. 原宿本店の美容師求人。共同代表がエフェクトブリーチを発案した1号店で、複雑なカラー履歴の見極め方と薬剤の選び方を現場で学べます。中途採用（スタイリスト・アシスタント）を募集中、応募は公式 LINE から。",
    learn: {
      heading: "原宿本店で学べること",
      lead:
        "2020年8月、iLe はこの原宿の一店舗から始まりました。エフェクトブリーチを発案した共同代表の西村 涼・酒井 元樹が在籍する、iLe の1号店です。",
      points: [
        {
          title: "複雑なカラー履歴を見極める考え方",
          body:
            "原宿本店には、黒染め・セルフカラー・他店でのブリーチなど、履歴が重なった髪のご相談が届きます。どこにどんな履歴が残っているかを読み取り、施術の順番を組み立てる考え方を、日々のカウンセリングと施術の中で学べます。",
        },
        {
          title: "髪の状態に合わせた薬剤の選び方",
          body:
            "同じ明るさを目指しても、髪の状態によって使う薬剤や塗り分けは変わります。共著『複雑履歴のブリーチ大全』を持つ共同代表の判断を、すぐそばで見て覚えられる環境です。",
        },
        {
          title: "技術を言葉で伝える力",
          body:
            "共同代表の二人は美容師向けセミナーの講師も務めています。お客様への説明や後輩への伝え方まで含めて、技術を言葉にする力を身につけられます。",
        },
      ],
    },
    payArea: "tokyo",
    newGradOpen: false,
    tourOpen: false,
  },
  {
    path: "harajuku-plus",
    salonSlug: "harajuku-b",
    storeLabel: "iLe.＋",
    areaLabel: "原宿・神宮前",
    title: "原宿・神宮前の美容師求人｜ハイトーン・デザインカラー｜iLe.＋",
    h1: "原宿・神宮前の美容師求人｜iLe.＋の採用情報",
    description:
      "原宿・神宮前（表参道 MANA 2F）の美容室 iLe.＋の美容師求人。ダメージに配慮したハイトーンや、バレイヤージュなどのデザインカラーを、仕上がりと髪への負担の両方から組み立てる施術を学べます。中途採用（スタイリスト・アシスタント）を募集中、応募は公式 LINE から。",
    learn: {
      heading: "iLe.＋で学べること",
      lead:
        "iLe.＋は、2022年に開いた原宿の2店舗目。表参道 MANA の2階にある、独立した空気と常連のお客様を持つ店舗です。",
      points: [
        {
          title: "ダメージに配慮したハイトーン",
          body:
            "明るさを出すことと、髪を残すことの両方を考えるのが iLe.＋のハイトーンです。ブリーチの回数や塗り分けを、仕上がりから逆算して決める考え方を学べます。",
        },
        {
          title: "バレイヤージュなどのデザインカラー",
          body:
            "バレイヤージュのように、色の置き方で見せるデザインカラー。色の置き方と、伸びてきたときの見え方まで含めた設計を、サロンワークの中で身につけられます。",
        },
        {
          title: "仕上がりと髪への負担を両立させる施術設計",
          body:
            "「なりたい色」と「髪の状態」がぶつかったとき、どちらを優先し、どう段階を踏むか。お客様と一緒に決めていく提案の組み立て方を学べます。",
        },
      ],
    },
    payArea: "tokyo",
    newGradOpen: false,
    tourOpen: false,
  },
  {
    path: "nagoya",
    salonSlug: "nagoya",
    storeLabel: "iLe. nagoya",
    areaLabel: "名古屋・栄",
    title: "名古屋・栄の美容師求人｜ブリーチ・カラー教育｜iLe. nagoya",
    h1: "名古屋・栄の美容師求人｜iLe. nagoyaの採用情報",
    description:
      "名古屋・栄（矢場町駅 徒歩6分）の美容室 iLe. nagoyaの美容師求人。原宿の iLe で磨かれたエフェクトブリーチとデザインカラーを、栄で働きながら原宿と同じ基準で学べます。中途採用（スタイリスト・アシスタント）を募集中、応募は公式 LINE から。",
    learn: {
      heading: "名古屋店で学べること",
      lead:
        "iLe. nagoyaは、2025年11月に開いた中部の店舗です。名古屋にいながら、原宿で生まれた技術と基準で仕事ができます。",
      points: [
        {
          title: "原宿と同じ基準のエフェクトブリーチ",
          body:
            "エフェクトブリーチの理論は iLe Academy として体系化され、全店舗のスタイリストが同じ技術体系を共有しています。東京へ移らなくても、原宿と同じ基準でブリーチとデザインカラーを学べます。",
        },
        {
          title: "色ムラ・複雑な履歴の髪への対応",
          body:
            "名古屋店にも、黒染めやセルフカラー、他店でのブリーチによる色ムラのご相談が届きます。履歴を伺い、髪の状態を確かめてから施術を決める流れを、実際のお客様の髪で学べます。",
        },
        {
          title: "店舗を越えた学び合い",
          body:
            "全店舗のスタイリストが同じ技術体系を共有しているので、名古屋にいても原宿・長岡のスタイリストと技術の話ができます。",
        },
      ],
    },
    payArea: "nagoya",
    newGradOpen: false,
    tourOpen: true,
  },
  {
    path: "nagaoka",
    salonSlug: "nagaoka",
    storeLabel: "iLe. nagaoka",
    areaLabel: "長岡",
    title: "長岡の美容師求人｜新卒・中途採用・ブリーチ教育｜iLe. nagaoka",
    h1: "長岡の美容師求人｜iLe. nagaokaの採用情報",
    description:
      "新潟・長岡（古正寺・イオン長岡店の裏）の美容室 iLe. nagaokaの美容師求人。東京・原宿の iLe で磨かれたエフェクトブリーチとデザインカラーを、長岡で働きながら原宿と同じ基準で学べます。新卒アシスタントと中途採用（スタイリスト・アシスタント）を募集中、応募は公式 LINE から。",
    learn: {
      heading: "長岡店で学べること",
      lead:
        "iLe. nagaokaは、2025年3月に開いた新潟の店舗です。地元・長岡で働きながら、東京・原宿の iLe と同じ技術を学べます。いま新卒採用を受け付けているのは、4店舗のうち長岡だけです。",
      points: [
        {
          title: "東京・原宿の技術を、長岡で",
          body:
            "エフェクトブリーチは、共同代表の西村 涼・酒井 元樹が原宿で発案した技術です。その理論は iLe Academy として体系化され、長岡のスタイリストも原宿と同じ技術体系で仕事をしています。",
        },
        {
          title: "新卒アシスタントからの基礎づくり",
          body:
            "新卒はアシスタントとして入社し、サロンワークの基礎から、iLe Academy に体系化されたブリーチ・デザインカラーの理論まで、段階を踏んで学べます。",
        },
        {
          title: "地域のお客様と長く付き合う仕事",
          body:
            "人と人のつながりを大切にする、地域に根づいた店舗です。お客様の髪を続けて見ていく中で、ハイトーンやデザインカラーを長く楽しんでもらう提案を学べます。",
        },
      ],
    },
    payArea: "nagaoka",
    newGradOpen: true,
    tourOpen: true,
  },
];

/** サロン見学ができる店の呼び名（/recruit の案内文用） */
export const tourStoresLabel = "名古屋・長岡";

export const getStoreRecruitBySalon = (salonSlug: string): StoreRecruit | undefined =>
  storeRecruits.find((r) => r.salonSlug === salonSlug);
