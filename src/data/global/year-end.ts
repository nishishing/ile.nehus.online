/**
 * 海外向けページの年末年始の案内（2026-12-05・04 海外サイト担当）。
 * 日付と店ごとの閉店時刻は日本語側と同じ ~data/year-end から読む（ここに日付を書かない）。
 * 来年は ~data/year-end の日付を書き換えれば、6言語ともそのまま使える。
 * 表示の有無も ~data/year-end の showYearEnd（ビルド時点で 1/5 の終わりまで）。
 */
import { yearEnd, showYearEnd, yearEndAllLine, yearEndSalonLine } from "~data/year-end";
import type { GlobalLocale } from "./locales";

export { showYearEnd };

interface YearEndText {
  /** 帯の札 */
  badge: string;
  /** 帯の本文（全店休みの期間） */
  bar: string;
  /** 帯の続き（短縮営業・狭い画面では隠す） */
  barMore: string;
  /** よくある質問の問い */
  q: string;
  /** よくある質問の答え（全店まとめ） */
  all: string;
  /** 店ページの1行（店ごと） */
  salon: (slug: string) => string;
}

const WEEKDAYS: Record<GlobalLocale, readonly string[]> = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  "zh-tw": ["週日", "週一", "週二", "週三", "週四", "週五", "週六"],
  "zh-cn": ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
  ko: ["일", "월", "화", "수", "목", "금", "토"],
  hi: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
  ja: ["日", "月", "火", "水", "木", "金", "土"],
};
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const HI_MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];

/** "2026-12-31" → 言語ごとの「月日（曜日）」 */
function md(iso: string, locale: GlobalLocale): string {
  const d = new Date(`${iso}T12:00:00+09:00`);
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  const w = WEEKDAYS[locale][d.getUTCDay()];
  switch (locale) {
    case "en":
      return `${EN_MONTHS[m]} ${day} (${w})`;
    case "hi":
      return `${day} ${HI_MONTHS[m]} (${w})`;
    case "ko":
      return `${m + 1}월 ${day}일(${w})`;
    case "ja":
      return `${m + 1}/${day}（${w}）`;
    default:
      return `${m + 1}月${day}日（${w}）`;
  }
}

/** 1/6 = 休みの最終日の翌日 */
function nextDay(iso: string): string {
  const d = new Date(`${iso}T12:00:00+09:00`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

const closeOf = (slug: string) => yearEnd.shortCloses[slug] ?? "16:00";

export function yearEndText(locale: GlobalLocale): YearEndText {
  const short = md(yearEnd.shortDay, locale);
  const from = md(yearEnd.closedFrom, locale);
  const to = md(yearEnd.closedThrough, locale);
  const reopen = md(nextDay(yearEnd.closedThrough), locale);
  const nagaoka = closeOf("nagaoka");
  const others = closeOf("harajuku-a");

  switch (locale) {
    case "en":
      return {
        badge: "New Year",
        bar: `All salons closed ${from} – ${to}`,
        barMore: `${short}: early closing (Nagaoka ${nagaoka}, others ${others})`,
        q: "Are you open over the New Year holidays?",
        all: `All four salons are closed from ${from} to ${to} (6 days). On ${short} they close early: the two Harajuku salons and Nagoya at ${others}, Nagaoka at ${nagaoka} (opening times as usual). Normal hours resume on ${reopen}.`,
        salon: (slug) => `New Year: open until ${closeOf(slug)} on ${short}, closed ${from} – ${to}. Normal hours from ${reopen}.`,
      };
    case "zh-tw":
      return {
        badge: "年末年初",
        bar: `${from}～${to} 全店公休`,
        barMore: `${short} 縮短營業（長岡 ${nagaoka}・其他 ${others}）`,
        q: "年末年初有營業嗎？",
        all: `${from}～${to} 共 6 天全店公休。${short} 縮短營業：原宿 2 間與名古屋營業到 ${others}，長岡營業到 ${nagaoka}（開店時間照常）。${reopen}起恢復正常營業。`,
        salon: (slug) => `年末年初：${short} 營業到 ${closeOf(slug)}，${from}～${to} 公休，${reopen}起照常營業。`,
      };
    case "zh-cn":
      return {
        badge: "年末年初",
        bar: `${from}～${to} 全店休息`,
        barMore: `${short} 缩短营业（长冈 ${nagaoka}・其他 ${others}）`,
        q: "年末年初营业吗？",
        all: `${from}～${to} 共 6 天全店休息。${short} 缩短营业：原宿 2 家与名古屋营业到 ${others}，长冈营业到 ${nagaoka}（开门时间照常）。${reopen}起恢复正常营业。`,
        salon: (slug) => `年末年初：${short} 营业到 ${closeOf(slug)}，${from}～${to} 休息，${reopen}起照常营业。`,
      };
    case "ko":
      return {
        badge: "연말연시",
        bar: `${from}~${to} 전 지점 휴무`,
        barMore: `${short} 단축 영업(나가오카 ${nagaoka}·그 외 ${others}까지)`,
        q: "연말연시에도 영업하나요?",
        all: `${from}부터 ${to}까지 6일간 전 지점이 쉽니다. ${short}은 단축 영업으로, 하라주쿠 2곳과 나고야는 ${others}까지, 나가오카는 ${nagaoka}까지 영업합니다(오픈 시간은 평소와 같습니다). ${reopen}부터 평소대로 영업합니다.`,
        salon: (slug) => `연말연시: ${short}은 ${closeOf(slug)}까지 단축 영업, ${from}~${to}은 휴무입니다. ${reopen}부터 평소대로 영업합니다.`,
      };
    case "hi":
      return {
        badge: "नया साल",
        bar: `${from} – ${to} सभी सैलून बंद`,
        barMore: `${short}: जल्दी बंद (नागाओका ${nagaoka}, बाकी ${others})`,
        q: "क्या नए साल की छुट्टियों में सैलून खुले रहते हैं?",
        all: `चारों सैलून ${from} से ${to} तक (6 दिन) बंद रहेंगे। ${short} को सैलून जल्दी बंद होंगे: हाराजुकु के दोनों सैलून और नागोया ${others} बजे, नागाओका ${nagaoka} बजे (खुलने का समय सामान्य)। ${reopen} से सामान्य समय पर खुलेंगे।`,
        salon: (slug) => `नया साल: ${short} को ${closeOf(slug)} बजे तक खुला, ${from} से ${to} तक बंद। ${reopen} से सामान्य समय।`,
      };
    case "ja":
      return {
        badge: "年末年始",
        bar: `${yearEnd.closedLabel}は全店お休み`,
        barMore: `${yearEnd.shortDayLabel}は短縮営業（長岡 ${nagaoka}・ほか ${others} まで）`,
        q: "年末年始の営業は？",
        all: yearEndAllLine,
        salon: (slug) => yearEndSalonLine(slug),
      };
  }
}
