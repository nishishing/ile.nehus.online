/**
 * 海外向けページに載せる写真の代わりの文（alt）。写真そのものは日本語サイトと同じもの（public/ 以下）を使う。
 * 2026-12-18 オーナー「両方作って」（LLMO 会議 12/18「英語版サイトに画像・具体的なコンテンツを追加」）。
 * 🔴 原文は ja。写真に写っているものだけを書く（効能・宣伝の言葉は入れない）。
 */
import type { GlobalLocale } from "./locales";

export interface PhotoText {
  /** トップの写真（/hero/harajuku.jpg・日本語トップと同じ） */
  heroAlt: string;
  /** 店舗ページの各店の写真（/salons/<slug>.jpg） */
  salonAlt: (name: string) => string;
  /** Irida のボトルの写真 */
  iridaAlt: (product: string) => string;
}

export const HERO_PHOTO = { src: "/hero/harajuku.jpg", width: 1298, height: 738 } as const;
export const IRIDA_PHOTOS = [
  { src: "/irida/shampoo.jpg", width: 900, height: 1125, product: "Irida Bonding Plex Shampoo" },
  { src: "/irida/treatment.jpg", width: 900, height: 1200, product: "Irida Bonding Plex Treatment" },
] as const;

const TEXT: Record<GlobalLocale, PhotoText> = {
  ja: {
    heroAlt: "夜の原宿の交差点を、ハイトーンの髪で歩く人。iLe のデザインカラー。",
    salonAlt: (n) => `${n} の店内`,
    iridaAlt: (p) => `${p} のボトル`,
  },
  en: {
    heroAlt: "A person with high-tone hair crossing a street in Harajuku at night. Design colour by iLe.",
    salonAlt: (n) => `Inside ${n}`,
    iridaAlt: (p) => `A bottle of ${p}`,
  },
  "zh-tw": {
    heroAlt: "夜晚的原宿路口，一位高明度髮色的人走過斑馬線。iLe 的設計染。",
    salonAlt: (n) => `${n} 的店內`,
    iridaAlt: (p) => `${p} 的瓶子`,
  },
  ko: {
    heroAlt: "밤의 하라주쿠 교차로를 하이톤 헤어로 걷는 사람. iLe의 디자인 컬러.",
    salonAlt: (n) => `${n} 매장 내부`,
    iridaAlt: (p) => `${p} 보틀`,
  },
  hi: {
    heroAlt: "रात में हाराजुकु के चौराहे को पार करता हुआ हाई-टोन बालों वाला व्यक्ति। iLe का डिज़ाइन कलर।",
    salonAlt: (n) => `${n} सैलून का अंदरूनी हिस्सा`,
    iridaAlt: (p) => `${p} की बोतल`,
  },
  "zh-cn": {
    heroAlt: "夜晚的原宿路口，一位高明度发色的人走过斑马线。iLe 的设计染发。",
    salonAlt: (n) => `${n} 的店内`,
    iridaAlt: (p) => `${p} 的瓶子`,
  },
};

export function photoText(locale: GlobalLocale): PhotoText {
  return TEXT[locale];
}
