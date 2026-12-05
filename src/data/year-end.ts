/**
 * 年末年始の営業（2026-12-05 オーナー「年始に関しては、今年は31から5までの休み、6日間！で、
 * 30日の営業時間は半日っていうのは、全ページで書いといてもいいかもですね！」）。
 * 12/30 の閉店時刻は 10/25・10/26 のオーナー回答（長岡 15:00・ほか 16:00）。開店は通常どおり。
 *
 * ⚠️ SSG のため表示の有無は**ビルド時点**で決まる。1/6（水）以降の最初のビルド
 * （auto-blog は平日朝）で自動的に消える。来年の年末年始は日付を書き換えて使い回す。
 */
export const yearEnd = {
  shortDay: "2026-12-30",
  shortDayLabel: "12/30（水）",
  closedFrom: "2026-12-31",
  closedThrough: "2027-01-05",
  closedLabel: "12/31（木）〜1/5（火）",
  reopenLabel: "1/6（水）",
  /** 12/30 の閉店時刻（店ごと）。 */
  shortCloses: {
    "harajuku-a": "16:00",
    "harajuku-b": "16:00",
    nagoya: "16:00",
    nagaoka: "15:00",
  } as Record<string, string>,
} as const;

/** ビルド時点で年末年始の案内を出すか（1/5 の終わりまで）。 */
export const showYearEnd =
  new Date() <= new Date(`${yearEnd.closedThrough}T23:59:59+09:00`);

/** 店ごとの1行（店舗ページ・地域ページ用）。 */
export function yearEndSalonLine(slug: string): string {
  const close = yearEnd.shortCloses[slug] ?? "16:00";
  return `年末年始: ${yearEnd.shortDayLabel}は ${close} までの短縮営業、${yearEnd.closedLabel}はお休みです。${yearEnd.reopenLabel}から通常どおり営業します。`;
}

/** 全店まとめの1文（FAQ・llms.txt 用）。 */
export const yearEndAllLine = `年末年始は ${yearEnd.closedLabel}の6日間、全店お休みです。${yearEnd.shortDayLabel}は短縮営業で、原宿の2店と名古屋は 16:00 まで、長岡は 15:00 までです（開店時間は通常どおり）。${yearEnd.reopenLabel}から通常どおり営業します。`;
