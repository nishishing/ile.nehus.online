/**
 * 4店の料金を並べた表（2026-12-16）。/menu・/effect-bleach・/faq が読む。
 * 🔴 金額はここに書かない。salon-menus.ts（HOT PEPPER Beauty の写し）のメニュー名で引く。
 *    名前が見つからなければビルドを止める（HPB の名前を変えて写し直したときに、黙って欠けないように）。
 *    HPB に無いメニューは null（「—」で出す）。ほかの店の値で埋めない。
 */
import { salonMenus } from "./salon-menus";

export const COMPARE_SHOPS = [
  { slug: "harajuku-a", label: "iLe.", area: "原宿" },
  { slug: "harajuku-b", label: "iLe.＋", area: "原宿・表参道" },
  { slug: "nagoya", label: "iLe. nagoya", area: "名古屋" },
  { slug: "nagaoka", label: "iLe. nagaoka", area: "長岡" },
] as const;
type Shop = (typeof COMPARE_SHOPS)[number]["slug"];

const ROWS: { label: string; names: Record<Shop, string | null> }[] = [
  { label: "カット", names: { "harajuku-a": "カット", "harajuku-b": "カット", nagoya: "カット", nagaoka: "カット" } },
  { label: "カラー", names: { "harajuku-a": "カラー", "harajuku-b": "カラー", nagoya: "カラー", nagaoka: "カラー" } },
  { label: "カット＋カラー", names: { "harajuku-a": "カット＋カラー", "harajuku-b": "カット＋カラー", nagoya: "カット＋カラー", nagaoka: "カット＋カラー" } },
  { label: "ブリーチ＋カラー", names: { "harajuku-a": "ケアブリーチ＋カラー", "harajuku-b": "ケアブリーチ＋カラー", nagoya: "ブリーチ+カラー", nagaoka: "ブリーチ＋カラー" } },
  { label: "カット＋ブリーチ＋カラー", names: { "harajuku-a": "カット＋ケアブリーチ＋カラー", "harajuku-b": "カット＋ケアブリーチ＋カラー", nagoya: "カット＋ブリーチ＋カラー", nagaoka: "カット＋ケアブリーチ＋カラー" } },
  { label: "ブリーチ2回＋カラー", names: { "harajuku-a": "2回ケアブリーチ＋カラー", "harajuku-b": "2回ケアブリーチ＋カラー", nagoya: "2回ブリーチ+カラー", nagaoka: null } },
  { label: "バレイヤージュ＋カラー", names: { "harajuku-a": "バレイヤージュ＋カラー", "harajuku-b": "エアタッチバレイヤージュ＋カラー", nagoya: "バレイヤージュ+カラー", nagaoka: "バレイヤージュ＋カラー" } },
  { label: "縮毛矯正", names: { "harajuku-a": "縮毛矯正", "harajuku-b": "縮毛矯正", nagoya: "縮毛矯正", nagaoka: "縮毛矯正" } },
];

const priceOf = (shop: Shop, name: string): string => {
  const hit = (salonMenus[shop] ?? []).flatMap((c) => c.items).find((m) => m.name === name);
  if (!hit) throw new Error(`menu-compare: ${shop} に「${name}」がありません（salon-menus.ts を確かめる）`);
  return hit.price;
};

export const menuCompare = ROWS.map((r) => ({
  label: r.label,
  prices: COMPARE_SHOPS.map((s) => {
    const n = r.names[s.slug];
    return n === null ? null : priceOf(s.slug, n);
  }),
}));

/** 「iLe.（原宿）¥22,000、…」の形（FAQ の文に使う） */
export const priceLine = (label: string): string => {
  const row = menuCompare.find((r) => r.label === label);
  if (!row) throw new Error(`menu-compare: 「${label}」の行がありません`);
  return COMPARE_SHOPS.map((s, i) => (row.prices[i] ? `${s.label}（${s.area}）${row.prices[i]}` : null))
    .filter(Boolean)
    .join("、");
};
