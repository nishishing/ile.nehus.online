/**
 * Irida の商品。/irida と、ホームケアの記事の下の案内（IridaPicks.astro）で使う。
 * 商品名・容量・価格・香り・使い方は公式オンラインストア（STORES）の商品ページ（2026-12-16 確認）。
 * 🔴 お店に出ていない商品は載せない。シャンプー＋トリートメントのセットは 2026-07 から単品だけの販売なので外した
 *    （セットをお店に戻したら、ここにも戻す）。
 * 商品名はカタカナを先に書く（「イリーダ オイル」「irida シャンプー」のように探す人に合わせる・2026-12-16）。
 */
export const IRIDA_SHOP = "https://ileing.stores.jp";

export type IridaKey = "shampoo" | "treatment" | "repair-milk" | "moist-oil" | "silky-oil" | "organic-balm";

export interface IridaProduct {
  key: IridaKey;
  name: string;
  /** 何の商品か（名前だけでは伝わらないもの） */
  kind?: string;
  en: string;
  volume: string;
  price: string;
  href: string;
  desc: string;
  /** 香り（お店の商品ページに書いてあるものだけ） */
  scent?: string;
}

const item = (id: string) => `${IRIDA_SHOP}/items/${id}`;

export const iridaProducts: readonly IridaProduct[] = [
  {
    key: "shampoo",
    name: "ボンディングプレックス シャンプー",
    en: "Irida Bonding Plex Shampoo",
    volume: "300ml",
    price: "¥2,970",
    href: item("6a36b9d85f5ac5565fb84d52"),
    desc: "少量でも豊かな泡立ち。うるおいを守りながら、軽やかにしっとりまとまる洗い上がりへ。",
  },
  {
    key: "treatment",
    name: "ボンディングプレックス トリートメント",
    en: "Irida Bonding Plex Treatment",
    volume: "300ml",
    price: "¥2,970",
    href: item("6a36ba1d5f5ac5565fb84d8a"),
    desc: "重さでごまかさない。補修力と軽やかさを両立し、指通りのよい柔らかな質感へ導く。",
  },
  {
    key: "repair-milk",
    name: "リペアミルク",
    kind: "洗い流さないトリートメント",
    en: "Repair Milk",
    volume: "140ml",
    price: "¥3,300",
    href: item("63eb4b6ee2f3b6756627cc82"),
    desc: "ブリーチやカラーを重ねた髪、しっとりやわらかい質感が好きな方に。タオルドライした髪に少量を、毛先を中心に広げてから乾かします。",
    scent: "キンモクセイ",
  },
  {
    key: "moist-oil",
    name: "モイストオイル",
    kind: "艶ありのヘアオイル",
    en: "Moist Oil",
    volume: "100ml",
    price: "¥3,300",
    href: item("5fce3844df515926fe472843"),
    desc: "しっとりとウェットな質感に。濡れ髪のスタイルや、髪にまとまりがほしい方に。",
    scent: "洋梨・フリージア・パチョリ",
  },
  {
    key: "silky-oil",
    name: "シルキーオイル",
    kind: "艶なしのヘアオイル",
    en: "Silky Oil",
    volume: "100ml",
    price: "¥3,300",
    href: item("5fce3889df515904614731a1"),
    desc: "サラサラとした質感で、艶が出すぎない。ハイライトやバレイヤージュの髪、強いウェット感が苦手な方に。",
    scent: "ローズ・フリージア・ピオニー",
  },
  {
    key: "organic-balm",
    name: "オーガニックバーム",
    kind: "ヘアバーム",
    en: "Organic Balm",
    volume: "30g",
    price: "¥3,300",
    href: item("60eac9b8ec87710bc508fa8b"),
    desc: "固すぎず柔らかすぎない、扱いやすいヘアバーム。程よいセット力で、ナチュラルなメンズスタイルにも。",
    scent: "洋梨・ホワイトムスク・洗い立てのリネン",
  },
];

/** ホームケアの記事 → 記事の下に出す商品（記事の話題に合うものだけ） */
export const iridaPicks: Readonly<Record<string, readonly IridaKey[]>> = {
  "irida-bonding-plex-shampoo-treatment": ["shampoo", "treatment", "repair-milk"],
  "bleach-aftercare-home": ["shampoo", "treatment", "repair-milk"],
  "bleached-hair-treatment-homecare-guide": ["treatment", "repair-milk", "silky-oil"],
  "salon-vs-store-treatment-difference": ["treatment", "repair-milk"],
  "bleach-hair-styling-products-guide": ["moist-oil", "silky-oil", "organic-balm"],
};
