/**
 * 海外向けの小さな多言語サイトの記事（「日本の美容師から見た日本」）。
 *
 * 🔴 原文は ja。訳は ja から作る。事実（店・価格・商品）は確定ファクト集だけ。
 *    日本一般の話は、言い切れることだけを書く（店ごとに違うことは「〜のことが多い」と書くか書かない）。
 * 🔴 商品名と効能は書かない（薬機法）。
 * 言語がそろっていない記事は、その言語のページを作らない（i18n に無い言語は出さない）。
 */
import type { GlobalLocale } from "./locales";

export interface ArticleBody {
  title: string;
  description: string;
  lead: string;
  sections: { h: string; p: string[] }[];
}

export interface GlobalArticle {
  slug: string;
  publishedAt: string; // YYYY-MM-DD (JST)
  i18n: Partial<Record<GlobalLocale, ArticleBody>>;
}

export const GLOBAL_ARTICLES: readonly GlobalArticle[] = [
  {
    slug: "first-salon-visit-in-japan",
    publishedAt: "2026-12-01",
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

export function articlesFor(locale: GlobalLocale) {
  return GLOBAL_ARTICLES.filter((a) => a.i18n[locale])
    .map((a) => ({ ...a, body: a.i18n[locale]! }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
