/**
 * 海外向けの小さな多言語サイト（/en /zh-tw /ko /hi /zh-cn /ja）の言語の一覧。
 * 2026-11-29 オーナー決定（第2案）。担当: 04 海外サイト担当。
 *
 * `ready: false` の言語はページを作らない（言語切替にも出さない）。
 * 翻訳を足したら text.ts に辞書を足し、ここを true にする。
 */
export type GlobalLocale = "en" | "zh-tw" | "ko" | "hi" | "zh-cn" | "ja";

export interface LocaleInfo {
  code: GlobalLocale;
  /** <html lang>（BCP 47） */
  htmlLang: string;
  /** <link rel="alternate" hreflang> */
  hreflang: string;
  /** og:locale */
  ogLocale: string;
  /** 言語切替に出す名前（その言語で書く） */
  label: string;
  ready: boolean;
  /**
   * Google のフォント・地図・動画を読み込んでよいか。
   * 中国本土では読めないので zh-cn は false（リンクにする）。
   */
  googleOk: boolean;
}

export const LOCALES: readonly LocaleInfo[] = [
  { code: "en", htmlLang: "en", hreflang: "en", ogLocale: "en_US", label: "English", ready: true, googleOk: true },
  { code: "zh-tw", htmlLang: "zh-Hant-TW", hreflang: "zh-TW", ogLocale: "zh_TW", label: "繁體中文", ready: true, googleOk: true },
  { code: "ko", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR", label: "한국어", ready: false, googleOk: true },
  { code: "hi", htmlLang: "hi", hreflang: "hi", ogLocale: "hi_IN", label: "हिन्दी", ready: false, googleOk: true },
  { code: "zh-cn", htmlLang: "zh-Hans-CN", hreflang: "zh-CN", ogLocale: "zh_CN", label: "简体中文", ready: false, googleOk: false },
  { code: "ja", htmlLang: "ja", hreflang: "ja", ogLocale: "ja_JP", label: "日本語", ready: true, googleOk: true },
];

export const READY_LOCALES = LOCALES.filter((l) => l.ready);

export function localeInfo(code: string): LocaleInfo {
  const info = LOCALES.find((l) => l.code === code);
  if (!info) throw new Error(`unknown global locale: ${code}`);
  return info;
}

/** getStaticPaths 用: 公開する言語だけ */
export function readyLocalePaths() {
  return READY_LOCALES.map((l) => ({ params: { lang: l.code } }));
}

/** /en + "/booking" → "/en/booking"、"" → "/en" */
export function localePath(code: GlobalLocale, sub = ""): string {
  return `/${code}${sub}`;
}
