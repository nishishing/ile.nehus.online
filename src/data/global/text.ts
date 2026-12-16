/**
 * 海外向けの小さな多言語サイトの文言（言語ごとの辞書）。
 *
 * 🔴 事実は確定ファクト集・site.ts・salons.ts だけ。書いてよいのは、そこにあることと
 *    オーナーが 2026-11-29 に決めたこと（予約＝ホットペッパーの手順を案内／Irida＝店頭で買える
 *    と案内／外国語対応のスタッフは載せない）だけ。
 * 🔴 Irida の効能は書かない（商品の種類と、仕上がりの名前＝「艶あり／艶なし」まで）。
 * 🔴 「10段階の診断」「ミリ単位の調整」「パーソナル減力」は使わない（2026-10-14）。
 * 🔴 Effect Bleach は「共同代表2人が考え、製品化を監修した」。「iLe が開発・製造」と書かない。
 * 🔴 英語・繁体字は日本語（ja）が原文。直すときは ja から直して訳し直す。
 */
import type { GlobalLocale } from "./locales";
import { ko, hi, zhCn } from "./text-more";

export interface Step {
  h: string;
  p: string;
}
export interface QA {
  q: string;
  a: string;
}
export interface IridaItem {
  name: string;
  kind: string;
  size: string;
  price: string;
}

export interface GlobalText {
  brandLine: string;
  skip: string;
  menu: string;
  languageLabel: string;
  nav: { home: string; journal: string; booking: string; irida: string; salons: string; faq: string };
  footer: { mainSite: string; privacy: string; operatedBy: string };
  readMore: string;
  jaNote: string;
  home: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    aboutH: string;
    about: string;
    guideH: string;
    guide: { booking: string; salons: string; irida: string; journal: string; faq: string };
    ebH: string;
    eb: (p: { year: number; countryCount: number; countries: string; ambassadors: string }) => string;
    ebCare: string;
    countries: string[];
    recognitionH: string;
    kami: (latest: string) => string;
    book: (p: { title: string; publisher: string; year: string }) => string;
    latestH: string;
  };
  booking: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    stepsH: string;
    steps: Step[];
    tipsH: string;
    tips: string[];
    salonsH: string;
    bookOn: string;
  };
  irida: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    nameStory: string;
    buyH: string;
    buySalonH: string;
    buySalon: string;
    buyOnlineH: string;
    buyOnline: string;
    onlineLink: string;
    lineupH: string;
    lineupNote: string;
    tip: string;
    cols: { name: string; kind: string; size: string; price: string };
    items: IridaItem[];
  };
  salons: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    labels: { address: string; access: string; hours: string; phone: string; everyDay: string; irregular: string };
    map: string;
    bookOn: string;
    area: Record<string, { area: string; access: string }>;
  };
  faq: {
    title: string;
    description: string;
    heading: string;
    items: QA[];
  };
  journal: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    published: string;
    otherLanguages: string;
  };
}

const en: GlobalText = {
  brandLine: "Hair salon from Harajuku, Tokyo",
  skip: "Skip to content",
  menu: "Menu",
  languageLabel: "Language",
  nav: {
    home: "Home",
    journal: "Journal",
    booking: "How to book",
    irida: "Irida",
    salons: "Salons",
    faq: "FAQ",
  },
  footer: { mainSite: "Main website (Japanese)", privacy: "Privacy policy (Japanese)", operatedBy: "Operated by ing inc." },
  readMore: "Read more",
  jaNote: "(Japanese)",
  home: {
    title: "Hair Salon in Harajuku, Tokyo｜Guide for Visitors",
    description:
      "iLe is a hair salon founded in Harajuku, Tokyo in 2020, with four salons in Japan. How to book, where to find us, how to buy our hair care Irida, and notes on hair in Japan.",
    eyebrow: "— For visitors to Japan",
    heading: "HAIR SALON IN HARAJUKU",
    lead: "Everything you need before visiting iLe: how to book, where we are, and how to get our hair care, Irida.",
    aboutH: "About iLe",
    about:
      "iLe (pronounced “iru”) is a hair salon brand operated by ing inc., founded in Harajuku, Tokyo in August 2020. We run four salons — two in Harajuku, one in Sakae (Nagoya) and one in Nagaoka (Niigata) — focusing on bleach, high-tone colour, balayage and design colour.",
    guideH: "Guide",
    guide: {
      booking: "Book on Hot Pepper Beauty, step by step.",
      salons: "Addresses, nearest stations and opening hours.",
      irida: "Where to buy our hair care brand.",
      journal: "Notes on hair and salons in Japan, from Japanese stylists.",
      faq: "Language, booking and more.",
    },
    ebH: "Effect Bleach",
    eb: ({ year, countryCount, countries, ambassadors }) =>
      `Effect Bleach is a bleach system conceived by our co-representatives, Motoki Sakai and Ryo Nishimura, who also supervised its productisation. Since its release in ${year}, it has spread to ${countryCount} countries (${countries}), with about ${ambassadors} ambassador stylists.`,
    ebCare:
      "Bleaching always carries some risk to the hair. We look at each person’s hair condition and colour history, adjust the products accordingly, and aim to keep the hair as healthy as we can.",
    countries: ["Japan", "South Korea", "Taiwan", "Hong Kong", "Mexico", "Malaysia"],
    recognitionH: "Recognition",
    kami: (latest) =>
      `KAMI CHARISMA, Hair Colour category — Motoki Sakai: awarded every year from the 2023 to the ${latest} Award. Ryo Nishimura: also awarded in the same category. The salon iLe. has been awarded every year since the 2023 Award.`,
    book: ({ title, publisher, year }) =>
      `Co-authored book: ${title} (${publisher}, ${year}) by Motoki Sakai and Ryo Nishimura.`,
    latestH: "Journal",
  },
  booking: {
    title: "How to Book a Hair Salon in Japan (Hot Pepper Beauty)",
    description:
      "Step-by-step guide to booking iLe on Hot Pepper Beauty, Japan’s salon booking site (Japanese only): choose a menu, pick a date and time, enter your details, confirm.",
    heading: "HOW TO BOOK",
    lead:
      "We take bookings on Hot Pepper Beauty, a salon booking site that is in Japanese only. Here is what each screen says and what to press. Your browser’s translate feature can also help.",
    stepsH: "Step by step",
    steps: [
      {
        h: "Open the salon’s page",
        p: "Choose a salon below and open its Hot Pepper Beauty page. Press the button 「空席確認・予約する」 (check availability and book).",
      },
      {
        h: "STEP 1 「クーポン・メニューを選ぶ」 — choose a menu",
        p: "Pick a coupon or menu and press 「このクーポンで空席確認・予約する」. Each one is marked 「新規」 (first visit), 「再来」 (returning guests) or 「全員」 (everyone). On your first visit, choose 「新規」 or 「全員」.",
      },
      {
        h: "STEP 2 「日時を指定する」 — choose a stylist, date and time",
        p: "Under 「スタイリストを指名」, choose a stylist or 「指名なし」 (no preference). In the calendar, ◎ means available and × means not available. 「次の一週間」 shows the next week.",
      },
      {
        h: "STEP 3 「お客様情報入力」 — enter your details",
        p: "Log in or register, then enter your details as asked on the screen.",
      },
      {
        h: "STEP 4 「予約内容の確認」 — confirm",
        p: "Check the salon, menu, date and time, and confirm. When you see 「予約完了」, your booking is complete.",
      },
    ],
    tipsH: "Good to know",
    tips: [
      "Our salons operate in Japanese. A translation app on your phone helps during the consultation.",
      "Bleach and high-tone colour often take several hours. Check the estimated time shown on the booking page.",
      "Bring photos of the style you want, and tell us about any bleach, colour, perm or straightening you have had.",
    ],
    salonsH: "Choose a salon",
    bookOn: "Book on Hot Pepper Beauty (Japanese)",
  },
  irida: {
    title: "Irida — Hair Care by iLe｜Where to Buy",
    description:
      "Irida is the hair care brand of iLe, planned, developed and sold by ing inc. You can buy it at iLe when you visit. The online store ships within Japan only.",
    heading: "IRIDA",
    lead: "Irida is the hair care brand of iLe, planned, developed and sold by ing inc., the company behind iLe.",
    nameStory: "“Irida” means “rainbow” in ancient Greek.",
    buyH: "Where to buy",
    buySalonH: "At iLe, when you visit",
    buySalon: "You can buy Irida at the salon. Ask at reception during your visit.",
    buyOnlineH: "Online store (Japanese)",
    buyOnline: "Our online store delivers within Japan only. International shipping is not available.",
    onlineLink: "irida STORE (ileing.stores.jp)",
    lineupH: "Lineup",
    lineupNote: "Prices are those on the online store (tax included) as of November 2026.",
    tip: "We recommend using the Bonding Plex shampoo together with the treatment.",
    cols: { name: "Product", kind: "Type", size: "Size", price: "Price" },
    items: [
      { name: "Bonding Plex Shampoo", kind: "Shampoo", size: "300 ml", price: "¥2,970" },
      { name: "Bonding Plex Treatment", kind: "Treatment", size: "300 ml", price: "¥2,970" },
      { name: "repair milk", kind: "Leave-in treatment", size: "140 ml", price: "¥3,300" },
      { name: "moist oil", kind: "Hair oil (glossy finish)", size: "100 ml", price: "¥3,300" },
      { name: "silky oil", kind: "Hair oil (non-glossy finish)", size: "100 ml", price: "¥3,300" },
      { name: "organic balm", kind: "Hair balm", size: "30 g", price: "¥3,300" },
    ],
  },
  salons: {
    title: "Salons in Harajuku, Nagoya and Nagaoka｜Access",
    description:
      "Four iLe salons in Japan: two in Harajuku (Tokyo), one in Sakae (Nagoya) and one in Nagaoka (Niigata). Addresses, nearest stations, opening hours and booking links.",
    heading: "SALONS",
    lead: "Two salons in Harajuku, Tokyo, one in Nagoya and one in Nagaoka. iLe. in Harajuku closes on irregular days; the other three are open every day.",
    labels: { address: "Address", access: "Access", hours: "Hours", phone: "Phone", everyDay: "open every day", irregular: "closed on irregular days" },
    map: "Map (Google Maps)",
    bookOn: "Book on Hot Pepper Beauty (Japanese)",
    area: {
      "harajuku-a": {
        area: "Harajuku, Tokyo",
        access: "2 min walk from Meiji-jingumae Station / 7 min walk from Harajuku Station",
      },
      "harajuku-b": {
        area: "Harajuku / Omotesando, Tokyo",
        access: "5 min walk from Meiji-jingumae Station / 7 min walk from Harajuku Station",
      },
      nagoya: { area: "Sakae, Nagoya", access: "9 min walk from Sakae Station / 6 min walk from Yabacho Station" },
      nagaoka: { area: "Nagaoka, Niigata", access: "Behind AEON Nagaoka (Koshoji area)" },
    },
  },
  faq: {
    title: "FAQ — Visiting iLe from Abroad",
    description:
      "Questions from visitors to Japan: booking, language, opening hours and how to buy Irida at iLe, a hair salon from Harajuku, Tokyo.",
    heading: "FAQ",
    items: [
      {
        q: "Do I need to book?",
        a: "We recommend booking in advance on Hot Pepper Beauty. Our booking guide shows each step.",
      },
      {
        q: "Can I book in English?",
        a: "Hot Pepper Beauty is in Japanese only. Our step-by-step guide explains each screen, and your browser’s translate feature can also help.",
      },
      {
        q: "Do the staff speak English?",
        a: "Our salons operate in Japanese. A translation app on your phone helps during the consultation.",
      },
      {
        q: "When are you open?",
        a: "iLe. in Harajuku closes on irregular days, so please check its Hot Pepper Beauty page for days off. The other three salons are open every day. Harajuku: 10:00–20:00. Nagoya: 10:00–20:30. Nagaoka: 9:00–23:00.",
      },
      {
        q: "Can I buy Irida from abroad?",
        a: "Our online store delivers within Japan only. You can buy Irida at iLe when you visit.",
      },
    ],
  },
  journal: {
    title: "Journal — Hair and Salons in Japan",
    description:
      "Notes from Japanese stylists at iLe for visitors: booking a salon in Japan, what to know before you go, and hair in Tokyo.",
    heading: "JOURNAL",
    lead: "Japan, seen by Japanese hair stylists.",
    published: "Published",
    otherLanguages: "Also in",
  },
};

const zhTw: GlobalText = {
  brandLine: "來自東京原宿的美髮沙龍",
  skip: "跳到主要內容",
  menu: "選單",
  languageLabel: "語言",
  nav: {
    home: "首頁",
    journal: "專欄",
    booking: "預約方式",
    irida: "Irida",
    salons: "店鋪",
    faq: "常見問題",
  },
  footer: { mainSite: "官方網站（日文）", privacy: "隱私權政策（日文）", operatedBy: "營運：ing inc.（株式會社 ing）" },
  readMore: "閱讀全文",
  jaNote: "（日文）",
  home: {
    title: "iLe — 東京原宿美髮沙龍｜訪日旅客指南",
    description:
      "iLe 是 2020 年創立於東京原宿的美髮沙龍，在日本共有 4 間店。預約方式、店鋪位置、自有護髮品牌 Irida 的購買方式，以及日本髮型的相關資訊。",
    eyebrow: "— 給訪日的你",
    heading: "HAIR SALON IN HARAJUKU",
    lead: "來 iLe 之前需要知道的事：如何預約、店在哪裡，以及如何買到我們的護髮品牌 Irida。",
    aboutH: "關於 iLe",
    about:
      "iLe（讀音近似「iru」）是由 ing inc. 營運的美髮沙龍品牌，2020 年 8 月創立於東京原宿。目前共有 4 間店：原宿 2 間、名古屋（榮）1 間、新潟（長岡）1 間，專長為漂髮、高明度染髮、手刷染（Balayage）與設計染。",
    guideH: "指南",
    guide: {
      booking: "一步步教你用 Hot Pepper Beauty 預約。",
      salons: "地址、最近車站與營業時間。",
      irida: "我們的護髮品牌在哪裡買得到。",
      journal: "日本美髮師眼中的日本髮型與美髮沙龍。",
      faq: "語言、預約等常見問題。",
    },
    ebH: "Effect Bleach",
    eb: ({ year, countryCount, countries, ambassadors }) =>
      `Effect Bleach 是由本店兩位共同代表酒井元樹與西村涼構思，並監修其產品化的漂髮系統。自 ${year} 年推出以來，已擴展至 ${countryCount} 個國家與地區（${countries}），約有 ${ambassadors} 位大使髮型師。`,
    ebCare:
      "漂髮必然會對頭髮造成一定的負擔。我們會依照每位顧客的髮況與過去的染燙紀錄調整藥劑，盡可能維持頭髮的健康。",
    countries: ["日本", "韓國", "台灣", "香港", "墨西哥", "馬來西亞"],
    recognitionH: "獲獎與著作",
    kami: (latest) =>
      `KAMI CHARISMA 髮色部門 — 酒井元樹：2023 至 ${latest} 年度每年獲獎。西村涼：同部門亦獲獎。沙龍 iLe. 自 2023 年度起每年獲獎。`,
    book: ({ title, publisher, year }) => `共同著作：《${title}》（${publisher}，${year} 年），酒井元樹、西村涼 合著。`,
    latestH: "專欄",
  },
  booking: {
    title: "日本美髮沙龍怎麼預約？用 Hot Pepper Beauty 預約 iLe",
    description:
      "用日本的美髮預約網站 Hot Pepper Beauty（僅日文）預約 iLe 的步驟：選擇方案、選日期時間、填寫資料、確認。",
    heading: "HOW TO BOOK",
    lead:
      "我們透過 Hot Pepper Beauty 接受預約，這個預約網站只有日文。以下說明每個畫面寫了什麼、該按哪裡。也可以使用瀏覽器的翻譯功能。",
    stepsH: "預約步驟",
    steps: [
      {
        h: "打開店鋪頁面",
        p: "從下方選擇店鋪，打開該店的 Hot Pepper Beauty 頁面，按下「空席確認・予約する」（查詢空位・預約）。",
      },
      {
        h: "STEP 1「クーポン・メニューを選ぶ」— 選擇方案",
        p: "選擇優惠券或方案後，按「このクーポンで空席確認・予約する」。每個方案都會標示「新規」（初次來店）、「再来」（再次來店）或「全員」（所有人）。第一次來店請選「新規」或「全員」。",
      },
      {
        h: "STEP 2「日時を指定する」— 選擇設計師、日期與時間",
        p: "在「スタイリストを指名」選擇設計師，或選「指名なし」（不指定）。月曆中 ◎ 表示可預約，× 表示無法預約。「次の一週間」可查看下一週。",
      },
      {
        h: "STEP 3「お客様情報入力」— 填寫資料",
        p: "登入或註冊後，依畫面指示填寫資料。",
      },
      {
        h: "STEP 4「予約内容の確認」— 確認",
        p: "確認店鋪、方案、日期與時間後送出。看到「予約完了」就代表預約完成。",
      },
    ],
    tipsH: "小提醒",
    tips: [
      "店內以日文溝通。諮詢時使用手機的翻譯 App 會很有幫助。",
      "漂髮與高明度染髮通常需要好幾個小時，請參考預約頁面上標示的所需時間。",
      "請帶著想要的髮型照片，並告訴我們過去是否漂過、染過、燙過或做過離子燙。",
    ],
    salonsH: "選擇店鋪",
    bookOn: "在 Hot Pepper Beauty 預約（日文）",
  },
  irida: {
    title: "Irida — iLe 的護髮品牌｜購買方式",
    description:
      "Irida 是 iLe 的護髮品牌，由 ing inc. 企劃、開發與販售。來店時可在 iLe 購買。網路商店僅配送日本國內。",
    heading: "IRIDA",
    lead: "Irida 是 iLe 的護髮品牌，由經營 iLe 的 ing inc. 企劃、開發與販售。",
    nameStory: "「Irida」在古希臘語中是「彩虹」的意思。",
    buyH: "購買方式",
    buySalonH: "來 iLe 時在店內購買",
    buySalon: "可以在店內購買 Irida。來店時請洽櫃台。",
    buyOnlineH: "網路商店（日文）",
    buyOnline: "網路商店僅配送日本國內，無法寄送海外。",
    onlineLink: "irida STORE（ileing.stores.jp）",
    lineupH: "商品一覽",
    lineupNote: "價格為 2026 年 11 月網路商店的含稅價格。",
    tip: "Bonding Plex 洗髮精建議與護髮素一起使用。",
    cols: { name: "商品", kind: "種類", size: "容量", price: "價格" },
    items: [
      { name: "Bonding Plex Shampoo", kind: "洗髮精", size: "300 ml", price: "¥2,970" },
      { name: "Bonding Plex Treatment", kind: "護髮素", size: "300 ml", price: "¥2,970" },
      { name: "repair milk", kind: "免沖洗護髮乳", size: "140 ml", price: "¥3,300" },
      { name: "moist oil", kind: "護髮油（有光澤）", size: "100 ml", price: "¥3,300" },
      { name: "silky oil", kind: "護髮油（無光澤）", size: "100 ml", price: "¥3,300" },
      { name: "organic balm", kind: "髮蠟（Hair balm）", size: "30 g", price: "¥3,300" },
    ],
  },
  salons: {
    title: "iLe 店鋪 — 原宿・名古屋・長岡｜交通與營業時間",
    description:
      "iLe 在日本的 4 間店：東京原宿 2 間、名古屋榮 1 間、新潟長岡 1 間。地址、最近車站、營業時間與預約連結。",
    heading: "SALONS",
    lead: "東京原宿 2 間、名古屋 1 間、長岡 1 間。原宿的 iLe. 為不定期公休，其他 3 間全年無休。",
    labels: { address: "地址", access: "交通", hours: "營業時間", phone: "電話", everyDay: "全年無休", irregular: "不定期公休" },
    map: "地圖（Google 地圖）",
    bookOn: "在 Hot Pepper Beauty 預約（日文）",
    area: {
      "harajuku-a": { area: "東京・原宿", access: "明治神宮前站 步行 2 分鐘／原宿站 步行 7 分鐘" },
      "harajuku-b": { area: "東京・原宿／表參道", access: "明治神宮前站 步行 5 分鐘／原宿站 步行 7 分鐘" },
      nagoya: { area: "名古屋・榮", access: "榮站 步行 9 分鐘／矢場町站 步行 6 分鐘" },
      nagaoka: { area: "新潟・長岡", access: "永旺（AEON）長岡店後方（古正寺一帶）" },
    },
  },
  faq: {
    title: "常見問題 — 從海外來 iLe",
    description: "訪日旅客的常見問題：預約、語言、營業時間，以及如何在東京原宿的美髮沙龍 iLe 購買 Irida。",
    heading: "FAQ",
    items: [
      { q: "需要預約嗎？", a: "建議事先在 Hot Pepper Beauty 預約。預約方式頁面有每個步驟的說明。" },
      {
        q: "可以用英文或中文預約嗎？",
        a: "Hot Pepper Beauty 只有日文。我們的預約教學會說明每個畫面，也可以使用瀏覽器的翻譯功能。",
      },
      { q: "店員會說英文或中文嗎？", a: "店內以日文溝通。諮詢時使用手機的翻譯 App 會很有幫助。" },
      {
        q: "營業時間是？",
        a: "原宿的 iLe. 為不定期公休，公休日請在 Hot Pepper Beauty 頁面確認；其他 3 間全年無休。原宿：10:00–20:00。名古屋：10:00–20:30。長岡：9:00–23:00。",
      },
      { q: "在海外買得到 Irida 嗎？", a: "網路商店僅配送日本國內。來店時可在 iLe 購買。" },
    ],
  },
  journal: {
    title: "專欄 — 日本的髮型與美髮沙龍",
    description: "iLe 的日本美髮師寫給訪日旅客：怎麼預約日本的美髮沙龍、去之前要知道的事、東京的髮型。",
    heading: "JOURNAL",
    lead: "日本美髮師眼中的日本。",
    published: "發布日期",
    otherLanguages: "其他語言",
  },
};

const ja: GlobalText = {
  brandLine: "東京・原宿の美容室",
  skip: "本文へスキップ",
  menu: "メニュー",
  languageLabel: "言語",
  nav: {
    home: "ホーム",
    journal: "記事",
    booking: "予約のしかた",
    irida: "Irida",
    salons: "店舗",
    faq: "よくある質問",
  },
  footer: { mainSite: "公式サイト（日本語）", privacy: "プライバシーポリシー", operatedBy: "運営: 株式会社ing" },
  readMore: "続きを読む",
  jaNote: "",
  home: {
    title: "iLe — 東京・原宿の美容室｜海外から来る方へ",
    description:
      "iLe は2020年に東京・原宿で創業した美容室で、国内に4店舗。予約のしかた・店の場所・ヘアケアブランド Irida の買い方と、日本の髪の話を、海外から来る方向けにまとめました。",
    eyebrow: "— 海外から来る方へ",
    heading: "HAIR SALON IN HARAJUKU",
    lead: "iLe に来る前に知っておきたいこと——予約のしかた、店の場所、ヘアケア Irida の買い方。",
    aboutH: "iLe について",
    about:
      "iLe（イル）は株式会社ing が運営する美容室ブランドで、2020年8月に東京・原宿で創業しました。原宿に2店、名古屋（栄）に1店、新潟（長岡）に1店の計4店舗。ブリーチ・ハイトーンカラー・バレイヤージュ・デザインカラーを得意としています。",
    guideH: "ご案内",
    guide: {
      booking: "ホットペッパービューティーでの予約を、画面ごとに。",
      salons: "住所・最寄り駅・営業時間。",
      irida: "ヘアケアブランドの買えるところ。",
      journal: "日本の美容師から見た、日本の髪と美容室。",
      faq: "言葉・予約など。",
    },
    ebH: "エフェクトブリーチ",
    eb: ({ year, countryCount, countries, ambassadors }) =>
      `エフェクトブリーチは、共同代表の酒井 元樹・西村 涼の2人が考え、製品化を監修したブリーチの方法です。${year}年の発売以来、${countryCount}か国・地域（${countries}）に広がり、アンバサダーの美容師は約${ambassadors}名です。`,
    ebCare:
      "ブリーチには、髪への負担がつきものです。一人ひとりの髪の状態やこれまでの履歴を見ながら薬剤を調整し、できるだけ髪を健やかに保てるよう努めています。",
    countries: ["日本", "韓国", "台湾", "香港", "メキシコ", "マレーシア"],
    recognitionH: "受賞と著書",
    kami: (latest) =>
      `KAMI CHARISMA ヘアカラー部門 — 酒井 元樹: 2023アワードから${latest}アワードまで毎年受賞。西村 涼: 同部門で受賞。サロン iLe. は2023アワードから毎年受賞。`,
    book: ({ title, publisher, year }) => `共著: 『${title}』（${publisher}・${year}年）酒井 元樹・西村 涼`,
    latestH: "記事",
  },
  booking: {
    title: "日本の美容室の予約のしかた — ホットペッパービューティーで iLe を予約する",
    description:
      "日本の美容室予約サイト、ホットペッパービューティー（日本語のみ）で iLe を予約する手順。メニューを選ぶ・日時を選ぶ・情報を入れる・確認する。",
    heading: "HOW TO BOOK",
    lead:
      "予約はホットペッパービューティーで受けています。サイトは日本語だけなので、画面ごとに何が書いてあり、どこを押すかを説明します。ブラウザの翻訳機能も使えます。",
    stepsH: "予約の流れ",
    steps: [
      {
        h: "店のページを開く",
        p: "下から店を選び、ホットペッパービューティーの店のページを開いて「空席確認・予約する」を押します。",
      },
      {
        h: "STEP 1「クーポン・メニューを選ぶ」",
        p: "クーポンかメニューを選び、「このクーポンで空席確認・予約する」を押します。それぞれに「新規」（初めて来店）・「再来」（2回目以降）・「全員」の印があります。初めての方は「新規」か「全員」を選んでください。",
      },
      {
        h: "STEP 2「日時を指定する」",
        p: "「スタイリストを指名」で担当を選ぶか、「指名なし」を選びます。カレンダーの ◎ は予約できる時間、× はできない時間です。「次の一週間」で翌週を見られます。",
      },
      {
        h: "STEP 3「お客様情報入力」",
        p: "ログインか会員登録をして、画面の案内どおりに情報を入れます。",
      },
      {
        h: "STEP 4「予約内容の確認」",
        p: "店・メニュー・日時を確かめて確定します。「予約完了」と出れば予約できています。",
      },
    ],
    tipsH: "知っておくと安心なこと",
    tips: [
      "店では日本語でやりとりします。カウンセリングでは、スマートフォンの翻訳アプリが役に立ちます。",
      "ブリーチやハイトーンカラーは、数時間かかることがよくあります。予約画面に出る所要時間の目安を見てください。",
      "なりたい髪型の写真を持ってきて、これまでのブリーチ・カラー・パーマ・縮毛矯正の履歴を教えてください。",
    ],
    salonsH: "店を選ぶ",
    bookOn: "ホットペッパービューティーで予約",
  },
  irida: {
    title: "Irida — iLe のヘアケアブランド｜買い方",
    description:
      "Irida は iLe のヘアケアブランドで、株式会社ing が企画・開発・販売しています。来店のときに iLe で買えます。オンラインストアの配送は日本国内のみです。",
    heading: "IRIDA",
    lead: "Irida（イリーダ）は iLe のヘアケアブランドです。iLe を運営する株式会社ing が企画・開発・販売しています。",
    nameStory: "「Irida」は、古代ギリシャ語で「虹」を意味する言葉です。",
    buyH: "買えるところ",
    buySalonH: "来店のときに、iLe で",
    buySalon: "Irida は店で買えます。来店の際に受付でお声がけください。",
    buyOnlineH: "オンラインストア（日本語）",
    buyOnline: "オンラインストアの配送は日本国内のみです。海外への発送はしていません。",
    onlineLink: "irida STORE（ileing.stores.jp）",
    lineupH: "ラインナップ",
    lineupNote: "価格は2026年11月時点のオンラインストアの税込価格です。",
    tip: "Bonding Plex シャンプーは、トリートメントと一緒に使うのがおすすめです。",
    cols: { name: "商品", kind: "種類", size: "容量", price: "価格" },
    items: [
      { name: "Bonding Plex Shampoo", kind: "シャンプー", size: "300 ml", price: "¥2,970" },
      { name: "Bonding Plex Treatment", kind: "トリートメント", size: "300 ml", price: "¥2,970" },
      { name: "repair milk", kind: "洗い流さないトリートメント", size: "140 ml", price: "¥3,300" },
      { name: "moist oil", kind: "ヘアオイル（艶あり）", size: "100 ml", price: "¥3,300" },
      { name: "silky oil", kind: "ヘアオイル（艶なし）", size: "100 ml", price: "¥3,300" },
      { name: "organic balm", kind: "ヘアバーム", size: "30 g", price: "¥3,300" },
    ],
  },
  salons: {
    title: "iLe の店舗 — 原宿・名古屋・長岡｜行き方と営業時間",
    description:
      "iLe の国内4店舗。東京・原宿に2店、名古屋・栄に1店、新潟・長岡に1店。住所・最寄り駅・営業時間・予約のリンク。",
    heading: "SALONS",
    lead: "東京・原宿に2店、名古屋に1店、長岡に1店。原宿の iLe. は不定休、ほかの3店は年中無休です。",
    labels: { address: "住所", access: "アクセス", hours: "営業時間", phone: "電話", everyDay: "年中無休", irregular: "不定休" },
    map: "地図（Google マップ）",
    bookOn: "ホットペッパービューティーで予約",
    area: {
      "harajuku-a": { area: "東京・原宿", access: "明治神宮前駅 徒歩2分／原宿駅 徒歩7分" },
      "harajuku-b": { area: "東京・原宿／表参道", access: "明治神宮前駅 徒歩5分／原宿駅 徒歩7分" },
      nagoya: { area: "名古屋・栄", access: "栄駅 徒歩9分／矢場町駅 徒歩6分" },
      nagaoka: { area: "新潟・長岡", access: "イオン長岡店 裏（古正寺・千秋方面）" },
    },
  },
  faq: {
    title: "よくある質問 — 海外から iLe へ",
    description: "海外から来る方のよくある質問。予約・言葉・営業時間・Irida の買い方（東京・原宿の美容室 iLe）。",
    heading: "FAQ",
    items: [
      { q: "予約は必要ですか？", a: "ホットペッパービューティーでの事前予約をおすすめしています。予約のしかたのページで手順を説明しています。" },
      {
        q: "英語で予約できますか？",
        a: "ホットペッパービューティーは日本語のみです。予約のしかたのページで画面ごとに説明しています。ブラウザの翻訳機能も使えます。",
      },
      { q: "スタッフは英語を話せますか？", a: "店では日本語でやりとりします。カウンセリングでは、スマートフォンの翻訳アプリが役に立ちます。" },
      { q: "営業時間は？", a: "原宿の iLe. は不定休です（お休みの日は Hot Pepper Beauty のページでご確認ください）。ほかの3店は年中無休です。原宿は 10:00〜20:00、名古屋は 10:00〜20:30、長岡は 9:00〜23:00。" },
      { q: "海外から Irida を買えますか？", a: "オンラインストアの配送は日本国内のみです。来店のときに iLe で買えます。" },
    ],
  },
  journal: {
    title: "記事 — 日本の髪と美容室",
    description: "iLe の美容師が、海外から来る方へ。日本の美容室の予約のしかた、行く前に知っておくこと、東京の髪。",
    heading: "JOURNAL",
    lead: "日本の美容師から見た日本。",
    published: "公開日",
    otherLanguages: "ほかの言語",
  },
};

const DICT: Partial<Record<GlobalLocale, GlobalText>> = { en, "zh-tw": zhTw, ko, hi, "zh-cn": zhCn, ja };

export function t(locale: GlobalLocale): GlobalText {
  const d = DICT[locale];
  if (!d) throw new Error(`no text for locale ${locale} — set ready:false in locales.ts`);
  return d;
}
