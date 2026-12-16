/**
 * 予約案内に足す「料金の目安・所要時間・支払い・持ってきてほしい写真」（2026-12-16・04 海外サイト担当）。
 *
 * 🔴 料金は ~data/salon-menus（HOT PEPPER Beauty の通常料金の写し）から読む。ここに金額を直に書かない
 *    （例外はロング料金の +¥2,200 だけ＝原宿2店の HPB メニュー欄「ロング料金 顎下2200〜」）。
 *    クーポンの金額は載せない（日本語の店舗ページと同じ決まり。入れ替わりが早い）。
 * 🔴 所要時間は HPB の予約画面の「施術時間合計（目安）」を原宿2店で読んだもの（2026-12-16）。
 *    カード類は4店の HPB「支払い方法」の欄（同日）。HPB を変えたらここも直す。
 * 🔴 料金・時間を書くのは予約案内だけ。記事には書かない（2026-11-30 の決まりのまま）。
 * 原文は ja。hi / zh-cn は用意していないので、その言語の予約案内には出ない。
 */
import { salonMenus, salonMenusCheckedAt } from "~data/salon-menus";
import type { GlobalLocale } from "./locales";

type RowKey = "color" | "bleach1" | "bleach2" | "balayage" | "mensBalayage";

/** 行ごとの、原宿2店の HPB メニュー名（salon-menus.ts の name と一字一句同じ） */
const SOURCE: Record<RowKey, Partial<Record<"harajuku-a" | "harajuku-b", string>>> = {
  color: { "harajuku-a": "カット＋カラー＋トリートメント", "harajuku-b": "カット+カラー+トリートメント" },
  bleach1: { "harajuku-a": "ケアブリーチ＋カラー＋TR", "harajuku-b": "ケアブリーチ＋カラー＋TR" },
  bleach2: { "harajuku-a": "2回ケアブリーチ＋カラー", "harajuku-b": "2回ケアブリーチ＋カラー" },
  balayage: { "harajuku-a": "バレイヤージュ＋カラー", "harajuku-b": "エアタッチバレイヤージュ＋カラー" },
  mensBalayage: { "harajuku-b": "メンズバレイヤージュ＋カラー" },
};

/** 所要時間の目安（分）。[短い方, 長い方] */
const MINUTES: Record<RowKey, [number, number]> = {
  color: [90, 120],
  bleach1: [240, 240],
  bleach2: [270, 300],
  balayage: [270, 300],
  mensBalayage: [270, 270],
};

function priceOf(key: RowKey): { min: number; max: number; from: boolean } {
  const found = Object.entries(SOURCE[key]).map(([salon, name]) => {
    const item = salonMenus[salon]?.flatMap((c) => c.items).find((i) => i.name === name);
    const m = item?.price.match(/^¥([\d,]+)(～?)$/);
    if (!m) throw new Error(`global/visit.ts: "${name}" (${salon}) is missing or has no price in salon-menus.ts`);
    return { yen: Number(m[1]!.replace(/,/g, "")), from: m[2] !== "" };
  });
  const yen = found.map((f) => f.yen);
  return { min: Math.min(...yen), max: Math.max(...yen), from: found.some((f) => f.from) };
}

interface VisitText {
  photosH: string;
  photosNote: string;
  photoAlt: [string, string, string, string];
  priceH: string;
  priceLead: string;
  cols: { menu: string; price: string; time: string };
  rows: Record<RowKey, string>;
  from: (yen: string) => string;
  hours: (h: string) => string;
  priceNotes: (checkedAt: string) => string[];
  payH: string;
  pay: string[];
  bringH: string;
  bring: string[];
}

const ja: VisitText = {
  photosH: "仕上がりの例",
  photosNote: "原宿の2店のスタイリストが手がけた髪です。",
  photoAlt: ["ブロンドの髪", "根元を暗く残したホワイトの髪", "アイスブルーのボブ", "ワインレッドのロングヘア"],
  priceH: "料金と時間の目安（原宿の2店）",
  priceLead: "税込の通常料金です。初めての方は、予約ページの「新規」のクーポンのほうが安いことがよくあります。",
  cols: { menu: "メニュー", price: "通常料金", time: "時間の目安" },
  rows: {
    color: "カット＋カラー＋トリートメント（ブリーチなし）",
    bleach1: "ブリーチ1回＋カラー＋トリートメント",
    bleach2: "ブリーチ2回＋カラー",
    balayage: "バレイヤージュ＋カラー",
    mensBalayage: "メンズバレイヤージュ＋カラー（iLe.＋）",
  },
  from: (y) => `${y}〜`,
  hours: (h) => `約${h}時間`,
  priceNotes: (d) => [
    "髪があごより長い方は、ロング料金（¥2,200〜）が加わるメニューがあります。",
    "担当のスタイリストによって、料金が変わったり指名料がかかったりします。金額は予約ページに出ます。",
    "時間は髪の長さやこれまでの履歴で変わります。その日の予定には余裕を持ってください。始める前に、合計の金額と終わる時間を聞いておくと安心です。",
    `料金は ${d} にホットペッパービューティーで確かめたものです。予約ページの金額と違うときは、予約ページが正しい金額です。名古屋と長岡の料金は、それぞれの予約ページにあります。`,
  ],
  payH: "使えるカード・支払い方法",
  pay: [
    "4店とも: Visa・Mastercard・JCB・American Express・QRコード決済",
    "iLe.（原宿）は Diners Club、名古屋と長岡は Diners Club・銀聯（UnionPay）・Discover も使えます。",
    "QRコード決済は、使えるアプリを店で確かめてください。",
  ],
  bringH: "見せてほしい写真",
  bring: [
    "なりたい髪の写真を2〜3枚。色がわかるものと、長さや形がわかるもの。",
    "今の髪の写真。前・横・後ろを、自然光で加工なしで撮ったもの。",
    "これまでのブリーチ・カラー・黒染め・パーマ・縮毛矯正と、その時期のメモ。翻訳アプリで日本語にしておくと伝わりやすくなります。",
  ],
};

const en: VisitText = {
  photosH: "Our work",
  photosNote: "Hair by stylists at our two Harajuku salons.",
  photoAlt: ["Blonde hair", "White hair with darker roots", "Ice blue bob", "Long wine red hair"],
  priceH: "Prices and time (Harajuku salons)",
  priceLead: "These are regular prices, tax included. On your first visit, the 「新規」 (first visit) coupons on the booking page are often cheaper.",
  cols: { menu: "Menu", price: "Regular price", time: "Approx. time" },
  rows: {
    color: "Cut + colour + treatment (no bleach)",
    bleach1: "One bleach + colour + treatment",
    bleach2: "Two bleaches + colour",
    balayage: "Balayage + colour",
    mensBalayage: "Men’s balayage + colour (iLe.＋)",
  },
  from: (y) => `from ${y}`,
  hours: (h) => `about ${h} hours`,
  priceNotes: (d) => [
    "If your hair is longer than your chin, a long-hair charge (from ¥2,200) is added to some menus.",
    "Prices can differ by stylist, and choosing a stylist may add a fee. The booking page shows the amount.",
    "The time depends on your hair length and history, so keep the rest of the day flexible. Before starting, ask for the total price and the finishing time.",
    `Prices checked on Hot Pepper Beauty on ${d}. If the booking page shows a different price, the booking page is correct. Prices for Nagoya and Nagaoka are on their own booking pages.`,
  ],
  payH: "Cards and payment",
  pay: [
    "All four salons: Visa, Mastercard, JCB, American Express and QR code payment.",
    "iLe. (Harajuku) also takes Diners Club. Nagoya and Nagaoka also take Diners Club, UnionPay and Discover.",
    "For QR code payment, please ask the salon which apps it accepts.",
  ],
  bringH: "Photos to show us",
  bring: [
    "Two or three photos of the hair you want: some that show the colour, some that show the length and shape.",
    "Photos of your hair now: front, side and back, in natural light, with no filter.",
    "A short note of any bleach, colour, black dye, perm or straightening you have had, and when. Translating it into Japanese with an app makes it easier to share.",
  ],
};

const zhTw: VisitText = {
  photosH: "作品範例",
  photosNote: "由原宿兩家店的設計師完成的髮型。",
  photoAlt: ["金髮", "髮根保留深色的白金髮", "冰藍色鮑伯頭", "酒紅色長髮"],
  priceH: "價格與時間參考（原宿兩家店）",
  priceLead: "以下是含稅的一般價格。第一次來店的話，預約頁面上標示「新規」（初次來店）的優惠券通常會更便宜。",
  cols: { menu: "項目", price: "一般價格", time: "所需時間" },
  rows: {
    color: "剪髮＋染髮＋護髮（不漂髮）",
    bleach1: "漂髮1次＋染髮＋護髮",
    bleach2: "漂髮2次＋染髮",
    balayage: "Balayage 手刷染＋染髮",
    mensBalayage: "男士 Balayage 手刷染＋染髮（iLe.＋）",
  },
  from: (y) => `${y} 起`,
  hours: (h) => `約 ${h} 小時`,
  priceNotes: (d) => [
    "頭髮長度超過下巴時，部分項目會加收長髮費用（¥2,200 起）。",
    "價格可能因設計師而異，指定設計師也可能需要指名費。金額會顯示在預約頁面上。",
    "所需時間會因髮長與過去的染燙紀錄而不同，當天行程請預留彈性。開始前先問清楚總金額和結束時間，會比較放心。",
    `價格為 ${d} 於 Hot Pepper Beauty 確認的內容。若與預約頁面不同，請以預約頁面為準。名古屋店與長岡店的價格請見各店的預約頁面。`,
  ],
  payH: "可使用的信用卡與付款方式",
  pay: [
    "四家店皆可使用：Visa、Mastercard、JCB、American Express、QR Code 行動支付。",
    "iLe.（原宿）另可使用 Diners Club；名古屋店與長岡店另可使用 Diners Club、銀聯卡（UnionPay）、Discover。",
    "可使用哪些 QR Code 支付 App，請向店家確認。",
  ],
  bringH: "請準備這些照片",
  bring: [
    "想要的髮型照片2～3張：看得出髮色的，以及看得出長度和造型的。",
    "目前頭髮的照片：正面、側面、後面，在自然光下拍攝，不要加濾鏡。",
    "簡單記下過去的漂髮、染髮、染黑、燙髮、離子燙以及大約時間。先用翻譯 App 翻成日文，溝通會更順利。",
  ],
};

const ko: VisitText = {
  photosH: "시술 사례",
  photosNote: "하라주쿠 두 매장의 디자이너가 시술한 헤어입니다.",
  photoAlt: ["블론드 헤어", "뿌리를 어둡게 남긴 화이트 헤어", "아이스 블루 단발", "와인 레드 긴 머리"],
  priceH: "가격과 소요 시간 (하라주쿠 두 매장)",
  priceLead: "세금이 포함된 정상가입니다. 첫 방문이라면 예약 페이지의 「新規」(첫 방문) 쿠폰이 더 저렴한 경우가 많습니다.",
  cols: { menu: "메뉴", price: "정상가", time: "예상 시간" },
  rows: {
    color: "커트 + 컬러 + 트리트먼트 (탈색 없음)",
    bleach1: "탈색(블리치) 1회 + 컬러 + 트리트먼트",
    bleach2: "탈색(블리치) 2회 + 컬러",
    balayage: "발레아쥬 + 컬러",
    mensBalayage: "남자 발레아쥬 + 컬러 (iLe.＋)",
  },
  from: (y) => `${y}부터`,
  hours: (h) => `약 ${h.replace("–", "~")}시간`,
  priceNotes: (d) => [
    "머리가 턱보다 길면 일부 메뉴에 긴 머리 추가 요금(¥2,200부터)이 붙습니다.",
    "디자이너에 따라 가격이 다를 수 있고, 디자이너를 지정하면 지정 비용(「指名料」)이 붙을 수 있습니다. 금액은 예약 페이지에 표시됩니다.",
    "시간은 머리 길이와 시술 이력에 따라 달라지므로 그날 일정은 여유 있게 잡아 주세요. 시작하기 전에 총금액과 끝나는 시간을 물어보세요.",
    `가격은 ${d}에 Hot Pepper Beauty에서 확인한 내용입니다. 예약 페이지와 금액이 다르면 예약 페이지의 금액이 적용됩니다. 나고야점과 나가오카점의 가격은 각 매장의 예약 페이지에 있습니다.`,
  ],
  payH: "사용할 수 있는 카드와 결제 방법",
  pay: [
    "네 매장 공통: Visa, Mastercard, JCB, American Express, QR코드 결제",
    "iLe.(하라주쿠)에서는 Diners Club도, 나고야점과 나가오카점에서는 Diners Club·UnionPay(은련)·Discover도 사용할 수 있습니다.",
    "QR코드 결제는 어떤 앱을 쓸 수 있는지 매장에 확인해 주세요.",
  ],
  bringH: "보여 주시면 좋은 사진",
  bring: [
    "원하는 헤어 사진 2~3장: 색이 잘 보이는 사진과 길이·모양이 잘 보이는 사진.",
    "지금 머리 사진: 앞·옆·뒤를 자연광에서 보정 없이 찍은 사진.",
    "지금까지 받은 탈색, 염색, 검은색 염색, 펌, 매직과 그 시기를 적은 메모. 번역 앱으로 미리 일본어로 바꿔 두면 전달하기 쉽습니다.",
  ],
};

const TEXT: Partial<Record<GlobalLocale, VisitText>> = { ja, en, "zh-tw": zhTw, ko };

/** 仕上がりの例。/styles に公開中の写真（style-photos.json）から、髪が主役で顔が正面に写っていないもの */
const PHOTOS = ["ig-sakai-motoki-01", "ig-takahashi-rena-02", "ig-takahashi-rena-05", "ig-horibe-mihana-05"] as const;

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const hour = (min: number) => String(min / 60);

export function visitGuide(locale: GlobalLocale) {
  const tx = TEXT[locale];
  if (!tx) return null;
  return {
    ...tx,
    notes: tx.priceNotes(salonMenusCheckedAt),
    photos: PHOTOS.map((p, i) => ({ src: `/style-photos/${p}.jpg`, alt: tx.photoAlt[i]! })),
    table: (Object.keys(SOURCE) as RowKey[]).map((key) => {
      const p = priceOf(key);
      const [a, b] = MINUTES[key];
      const range = p.min === p.max ? yen(p.min) : `${yen(p.min)}–${yen(p.max)}`;
      return {
        menu: tx.rows[key],
        price: p.from ? tx.from(range) : range,
        time: tx.hours(a === b ? hour(a) : `${hour(a)}–${hour(b)}`),
      };
    }),
  };
}
