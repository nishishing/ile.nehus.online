/**
 * 海外向けの小さな多言語サイトの記事（「日本の美容師から見た日本」）。
 *
 * 🔴 原文は ja。訳は ja から作る。事実（店・価格・商品）は確定ファクト集だけ。
 *    日本一般の話は、言い切れることだけを書く（店ごとに違うことは「〜のことが多い」と書くか書かない）。
 * 🔴 商品名と効能は書かない（薬機法）。
 * 言語がそろっていない記事は、その言語のページを作らない（i18n に無い言語は出さない）。
 */
import { LOCALES, READY_LOCALES, localePath, type GlobalLocale } from "./locales";

export interface ArticleBody {
  title: string;
  description: string;
  lead: string;
  sections: { h: string; p: string[] }[];
  /** よくある質問（あれば記事の末尾に出し、FAQPage の構造化データにも入れる） */
  faq?: { q: string; a: string }[];
}

export interface GlobalArticle {
  slug: string;
  publishedAt: string; // YYYY-MM-DD (JST)
  updatedAt?: string; // YYYY-MM-DD (JST)
  /**
   * 日本語コラム（/journal/<sourceSlug>）を元にした記事（2026-11-30 オーナー OK）。
   * この記事の日本語版は /ja/journal ではなく /journal/<sourceSlug>（重複を作らない・決定ログ 428b15ad-990a-8160-889e-c76da02ecbb0）。
   */
  sourceSlug?: string;
  /**
   * 記事の写真（public/ 以下・日本語サイトで使っている写真）。日本語コラム元の記事は、元の記事のアイキャッチを使うので書かない。
   * 2026-12-18 オーナー「両方作って」（LLMO 会議「英語版サイトに画像を追加」）
   */
  image?: { src: string; width: number; height: number };
  i18n: Partial<Record<GlobalLocale, ArticleBody>>;
}

const NATIVE_ARTICLES: readonly GlobalArticle[] = [
  {
    // 日本でブリーチをするには（2026-12-18 オーナー「両方作って」・LLMO 会議 12/18 の例）。hi / zh-cn は作らない
    slug: "getting-hair-bleached-in-japan",
    publishedAt: "2026-12-18",
    image: { src: "/journal/bleach-basics-for-beginners.jpg", width: 960, height: 1280 },
    i18n: {
      ja: {
        title: "日本でブリーチをするには｜旅行で来る方へ",
        description: "旅行中に日本の美容室でブリーチをしたい方へ。店の選び方、予約、当日見せるもの、1回で明るくならないとき、その後のケアまで、原宿の美容室 iLe の美容師がまとめました。",
        lead: "日本の美容室でブリーチをするには、ブリーチが得意な店を選び、予約をして、なりたい髪の写真とこれまでの髪の履歴を持って行くのが近道です。ブリーチに力を入れている原宿の美容室 iLe の美容師が、旅行で来る方に向けてまとめました。",
        sections: [
          {
            h: "日本の美容室でブリーチはできますか？",
            p: [
              "できます。日本ではブリーチやハイトーンカラーに力を入れている美容室が多く、明るい色やバレイヤージュの写真を載せている店も少なくありません。",
              "ただし、得意な技術は店ごとに違います。予約サイトの写真を見て、自分の髪に近い長さや元の色で、ブリーチをした写真が多い店を選びましょう。"
            ]
          },
          {
            h: "予約は早めに、その日の予定はゆったりと",
            p: [
              "日本の美容室は、予約してから行くのが一般的です。ブリーチは時間がかかるので、旅行の日程が決まったら早めに空きを見ておくと安心です。",
              "ブリーチの日は、数時間かかることがよくあります。その後に大事な予定を入れず、時間に余裕をもたせてください。"
            ]
          },
          {
            h: "当日は写真と髪の履歴を見せる",
            p: [
              "なりたい髪の写真を2〜3枚用意してください。色がよく分かる写真と、長さや形が分かる写真があると、言葉が通じなくても相談が進みます。",
              "これまでのブリーチ・カラー・黒染め・パーマ・縮毛矯正の時期も伝えてください。黒染めや自分で染めた髪は、明るくなりにくいことがあります。翻訳アプリに先に書いておくと、その場で見せられます。"
            ]
          },
          {
            h: "1回で希望の明るさにならないこともある",
            p: [
              "元の髪の色や、これまでのカラーの履歴によっては、1回のブリーチでは希望の明るさまで届かないことがあります。",
              "その場合は、ブリーチを2回にするか、日を分けるかを美容師と相談します。旅行中にどこまで明るくしたいかを、先に伝えておくと決めやすくなります。"
            ]
          },
          {
            h: "料金は「何が含まれるか」を見る",
            p: [
              "ブリーチのメニューは、その後に入れるカラーやトリートメントまで含むかどうかが店によって違います。メニューの説明に「ロング料金」とあれば、髪が長いと追加料金がかかります。",
              "分からないときは、始める前に合計の金額を聞いておくと安心です。iLe の料金と、ホットペッパービューティーでの予約のしかたは、予約のしかたのページにまとめています。"
            ]
          },
          {
            h: "ブリーチした後の旅行中のケア",
            p: [
              "ブリーチした髪は、色があせやすく、乾きにくくなります。洗った後はドライヤーで根元からしっかり乾かしてください。",
              "強い日差しやプールの塩素も、色あせの原因になることがあります。家に帰ってからのケアは、記事「ブリーチ後のヘアケア」で詳しく紹介しています。"
            ]
          },
          {
            h: "原宿でブリーチをするなら iLe",
            p: [
              "iLe は、2020年に原宿で生まれた美容室です。ブリーチ・ハイトーンカラー・バレイヤージュに力を入れていて、原宿に2店あります。共同代表の2人は、ブリーチ剤「エフェクトブリーチ」を考え、製品化を監修しました。共著書に『複雑履歴のブリーチ大全 iLe's BLEACH METHOD』があります。",
              "iLe は日本語で営業しています。写真と翻訳アプリがあれば、相談はスムーズに進みます。"
            ]
          }
        ],
        faq: [
          {
            q: "日本の美容室でブリーチを頼むのに、日本語は必要ですか？",
            a: "店によって違います。日本語だけの店でも、なりたい髪の写真と、翻訳アプリに書いた髪の履歴があれば相談できます。"
          },
          {
            q: "黒染めした髪でもブリーチできますか？",
            a: "多くの場合できますが、明るくなりにくく、1回では希望の色にならないことがあります。黒染めをした時期を必ず伝えてください。"
          },
          {
            q: "予約なしで行けますか？",
            a: "空きがあれば受ける店もありますが、ブリーチは時間がかかるので、予約してから行くのがおすすめです。"
          },
          {
            q: "1回のブリーチで金髪になりますか？",
            a: "元の髪の色や履歴によります。1回で届かないときは、2回目のブリーチや、日を分けることを美容師と相談します。"
          }
        ]
      },
      en: {
        title: "How to Get Your Hair Bleached in Japan",
        description: "Want to get your hair bleached at a salon in Japan? How to choose a salon, book, what to show your stylist, what if one bleach is not enough, and aftercare while you travel.",
        lead: "To get your hair bleached in Japan, choose a salon that specialises in bleach, book ahead, and bring photos of the hair you want plus your hair history. This guide is for visitors to Japan, from the stylists at iLe, a Harajuku salon focused on bleach.",
        sections: [
          {
            h: "Can you get your hair bleached at a salon in Japan?",
            p: [
              "Yes. Many salons in Japan focus on bleach and high-tone colour, and plenty of them show photos of bright colours and balayage.",
              "Each salon has different strengths, though. Look through the photos on a booking site and choose a salon with lots of bleached hair at a length and starting colour close to yours."
            ]
          },
          {
            h: "Book early and keep the rest of the day free",
            p: [
              "In Japan, people usually book a hair salon in advance. Bleach takes time, so check for open slots as soon as your travel dates are fixed.",
              "A bleach appointment often takes several hours. Keep the rest of the day relaxed and avoid planning anything important straight after."
            ]
          },
          {
            h: "Show photos and your hair history on the day",
            p: [
              "Bring two or three photos of the hair you want: some that show the colour clearly, and some that show the length and shape. Photos make it easy to talk even without a shared language.",
              "Also tell your stylist when you last had bleach, colour, black dye, a perm or straightening. Hair that has been dyed black or coloured at home can be harder to lighten. Type it into a translation app beforehand so you can show it straight away."
            ]
          },
          {
            h: "One round of bleach may not be enough",
            p: [
              "Depending on your natural colour and colour history, one round of bleach may not get your hair as light as you want.",
              "If so, your stylist will talk with you about a second bleach or about splitting it over two days. Tell them how light you want to go during your trip so the plan is easy to agree on."
            ]
          },
          {
            h: "Check what the price covers",
            p: [
              "Salons differ on whether a bleach menu includes the colour applied afterwards and a treatment. If the menu says 「ロング料金」, there is an extra charge for long hair.",
              "If you are not sure, ask for the total before the service starts. Our prices and how to book on Hot Pepper Beauty are on our booking guide page."
            ]
          },
          {
            h: "Caring for bleached hair while you travel",
            p: [
              "Bleached hair fades more easily and takes longer to dry. After washing, dry it thoroughly from the roots with a hair dryer.",
              "Strong sun and chlorine in swimming pools can also make the colour fade. For care once you are home, see our article on after-bleach hair care."
            ]
          },
          {
            h: "Getting bleached in Harajuku: iLe",
            p: [
              "iLe is a hair salon founded in Harajuku in 2020, with two salons there. We focus on bleach, high-tone colour and balayage. Our two co-representatives came up with the idea for Effect Bleach, a bleach product, and supervised its development. They also co-wrote a Japanese book on bleaching hair with a complex colour history.",
              "iLe works in Japanese. With photos and a translation app, consultations go smoothly."
            ]
          }
        ],
        faq: [
          {
            q: "Do I need to speak Japanese to get my hair bleached in Japan?",
            a: "It depends on the salon. Even where only Japanese is spoken, you can get by with photos of the hair you want and your hair history written in a translation app."
          },
          {
            q: "Can hair that was dyed black be bleached?",
            a: "In most cases, yes, but it is harder to lighten and may not reach the colour you want in one go. Always tell your stylist when you dyed it black."
          },
          {
            q: "Can I walk in without a booking?",
            a: "Some salons take walk-ins when they have time, but bleach takes a while, so we recommend booking ahead."
          },
          {
            q: "Will one round of bleach make my hair blonde?",
            a: "It depends on your natural colour and history. If one round is not enough, talk with your stylist about a second bleach or splitting it over two days."
          }
        ]
      },
      "zh-tw": {
        title: "在日本漂髮要知道的事｜給來日本旅行的你",
        description: "想在日本旅行時到美髮沙龍漂髮嗎？從選店、預約、當天要給設計師看什麼、一次漂不夠亮怎麼辦，到旅行中的護髮，由原宿 iLe 的美髮師整理。",
        lead: "想在日本的美髮沙龍漂髮，最快的方法是：選擇擅長漂髮的店、事先預約，並帶著想要的髮型照片和過去的染燙紀錄。專注漂髮的原宿美髮沙龍 iLe，由美髮師為來日本旅行的你整理。",
        sections: [
          {
            h: "在日本的美髮沙龍可以漂髮嗎？",
            p: [
              "可以。日本有很多專注漂髮和高明度染髮的美髮沙龍，也有不少店會放上亮色或手刷染（Balayage）的作品照片。",
              "不過每間店擅長的技術不同。建議在預約網站上看作品照片，選擇有很多漂髮作品、而且長度和原本髮色與自己相近的店。"
            ]
          },
          {
            h: "早點預約，當天行程排寬鬆一點",
            p: [
              "在日本，去美髮沙龍通常會事先預約。漂髮比較花時間，旅行日期決定後，建議早點查看空檔。",
              "漂髮當天常常需要好幾個小時。之後請不要排重要的行程，時間安排得寬鬆一些。"
            ]
          },
          {
            h: "當天給設計師看照片和染燙紀錄",
            p: [
              "請準備 2〜3 張想要的髮型照片。有看得清楚顏色的照片，也有看得出長度和髮型的照片，就算語言不通也能順利溝通。",
              "也請告訴設計師上次漂髮、染髮、染黑、燙髮或離子燙的時間。染黑過或自己在家染過的頭髮，有時比較不容易變亮。先寫在翻譯 App 裡，當場就能直接給設計師看。"
            ]
          },
          {
            h: "有時一次漂不到想要的亮度",
            p: [
              "依照原本的髮色和過去的染髮紀錄，有時漂一次還達不到想要的亮度。",
              "這時會和設計師討論要漂第二次，或是分成兩天進行。先說清楚旅行期間想亮到什麼程度，比較容易決定。"
            ]
          },
          {
            h: "看清楚價格包含什麼",
            p: [
              "漂髮方案是否包含之後的染髮和護髮，每間店不一樣。方案說明裡如果寫著「ロング料金」，代表長髮要另外加價。",
              "如果不確定，開始之前先問清楚總金額會比較安心。iLe 的價格和在 Hot Pepper Beauty 上的預約方式，都整理在預約方式的頁面。"
            ]
          },
          {
            h: "漂髮後旅行期間的護髮",
            p: [
              "漂過的頭髮比較容易褪色，也比較不容易乾。洗完頭後，請用吹風機從髮根仔細吹乾。",
              "強烈的陽光和泳池的氯也可能讓髮色褪色。回家後的護髮方式，請看我們的文章「漂髮後的居家護髮」。"
            ]
          },
          {
            h: "在原宿漂髮，就來 iLe",
            p: [
              "iLe 是 2020 年誕生於原宿的美髮沙龍，在原宿有 2 間店，專注於漂髮、高明度染髮和手刷染。兩位共同代表構思了漂粉「Effect Bleach」，並監修它的產品化。兩人也合著了一本關於複雜染髮紀錄漂髮的日文書。",
              "iLe 以日文服務。有照片和翻譯 App，溝通會很順利。"
            ]
          }
        ],
        faq: [
          {
            q: "在日本的美髮沙龍漂髮，需要會說日文嗎？",
            a: "每間店不一樣。就算只能用日文溝通，只要有想要的髮型照片，以及寫在翻譯 App 裡的染燙紀錄，也能好好討論。"
          },
          {
            q: "染黑過的頭髮可以漂嗎？",
            a: "大多數情況可以，但比較不容易變亮，也可能一次達不到想要的顏色。請一定告訴設計師染黑的時間。"
          },
          {
            q: "沒有預約可以直接去嗎？",
            a: "有些店有空檔時可以接受現場客人，但漂髮比較花時間，建議先預約再去。"
          },
          {
            q: "漂一次就能變成金髮嗎？",
            a: "要看原本的髮色和染髮紀錄。如果一次不夠，可以和設計師討論漂第二次，或分成兩天進行。"
          }
        ]
      },
      ko: {
        title: "일본에서 탈색하려면｜여행으로 오는 분을 위한 안내",
        description: "일본 여행 중에 미용실에서 탈색하고 싶나요? 미용실 고르는 법, 예약, 당일 보여 줄 것, 한 번에 밝아지지 않을 때, 여행 중 관리까지 하라주쿠 iLe 미용사가 정리했습니다.",
        lead: "일본 미용실에서 탈색하려면 탈색을 잘하는 곳을 고르고, 미리 예약하고, 원하는 머리 사진과 지금까지의 시술 이력을 가지고 가는 것이 가장 빠릅니다. 탈색에 힘을 쏟는 하라주쿠 미용실 iLe의 미용사가 여행으로 오는 분을 위해 정리했습니다.",
        sections: [
          {
            h: "일본 미용실에서 탈색할 수 있나요?",
            p: [
              "할 수 있습니다. 일본에는 탈색과 하이톤 컬러에 힘을 쏟는 미용실이 많고, 밝은 컬러나 발레아쥬 사진을 올려 두는 곳도 적지 않습니다.",
              "다만 잘하는 시술은 미용실마다 다릅니다. 예약 사이트의 사진을 보고, 내 머리와 길이나 원래 색이 비슷하면서 탈색한 사진이 많은 곳을 고르세요."
            ]
          },
          {
            h: "예약은 일찍, 그날 일정은 여유 있게",
            p: [
              "일본에서는 미용실을 미리 예약하고 가는 것이 일반적입니다. 탈색은 시간이 걸리므로 여행 날짜가 정해지면 빈 시간을 일찍 확인해 두세요.",
              "탈색하는 날에는 몇 시간이 걸리는 경우가 많습니다. 이후에 중요한 일정을 넣지 말고 여유 있게 계획하세요."
            ]
          },
          {
            h: "당일에는 사진과 시술 이력을 보여 주세요",
            p: [
              "원하는 머리 사진을 2~3장 준비하세요. 컬러가 잘 보이는 사진과 길이와 모양이 보이는 사진이 있으면 말이 잘 통하지 않아도 상담이 수월합니다.",
              "지금까지 탈색, 염색, 검정 염색, 펌, 매직을 언제 했는지도 알려 주세요. 검게 염색했거나 셀프 염색한 머리는 밝아지기 어려울 수 있습니다. 번역 앱에 미리 적어 두면 바로 보여 줄 수 있습니다."
            ]
          },
          {
            h: "한 번에 원하는 밝기가 나오지 않을 수도 있어요",
            p: [
              "원래 머리색이나 지금까지의 염색 이력에 따라서는 한 번의 탈색으로 원하는 밝기까지 가지 않을 수 있습니다.",
              "그럴 때는 탈색을 두 번 할지, 날을 나눌지 미용사와 상의합니다. 여행 중에 어느 정도까지 밝게 하고 싶은지 먼저 말해 두면 정하기 쉽습니다."
            ]
          },
          {
            h: "가격에 무엇이 포함되는지 보기",
            p: [
              "탈색 메뉴에 이후의 컬러와 트리트먼트까지 포함되는지는 미용실마다 다릅니다. 메뉴 설명에 「ロング料金」이라고 있으면 긴 머리는 추가 요금이 있다는 뜻입니다.",
              "잘 모르겠다면 시작하기 전에 총금액을 물어보는 것이 좋습니다. iLe의 가격과 Hot Pepper Beauty 예약 방법은 예약 방법 페이지에 정리해 두었습니다."
            ]
          },
          {
            h: "탈색 후 여행 중 관리",
            p: [
              "탈색한 머리는 색이 쉽게 빠지고 잘 마르지 않습니다. 감은 뒤에는 드라이어로 뿌리부터 꼼꼼히 말려 주세요.",
              "강한 햇빛과 수영장의 염소도 색이 빠지는 원인이 될 수 있습니다. 집에 돌아간 뒤의 관리는 「탈색 후 홈케어」 글에서 자세히 소개합니다."
            ]
          },
          {
            h: "하라주쿠에서 탈색한다면 iLe",
            p: [
              "iLe(이루)는 2020년 하라주쿠에서 시작한 미용실로, 하라주쿠에 매장이 2곳 있습니다. 탈색, 하이톤 컬러, 발레아쥬에 힘을 쏟고 있습니다. 공동 대표 두 사람은 탈색제 「Effect Bleach」를 구상하고 제품화를 감수했습니다. 복잡한 시술 이력의 탈색을 다룬 일본어 책도 함께 썼습니다.",
              "iLe는 일본어로 운영합니다. 사진과 번역 앱이 있으면 상담이 순조롭게 진행됩니다."
            ]
          }
        ],
        faq: [
          {
            q: "일본 미용실에서 탈색을 부탁하려면 일본어가 필요한가요?",
            a: "미용실마다 다릅니다. 일본어만 통하는 곳이라도 원하는 머리 사진과 번역 앱에 적은 시술 이력이 있으면 상담할 수 있습니다."
          },
          {
            q: "검게 염색한 머리도 탈색할 수 있나요?",
            a: "대부분 가능하지만 밝아지기 어렵고, 한 번에 원하는 색이 나오지 않을 수 있습니다. 검게 염색한 시기를 꼭 알려 주세요."
          },
          {
            q: "예약 없이 가도 되나요?",
            a: "빈자리가 있으면 받아 주는 곳도 있지만, 탈색은 시간이 걸리므로 예약하고 가는 것을 추천합니다."
          },
          {
            q: "탈색 한 번으로 금발이 되나요?",
            a: "원래 머리색과 이력에 따라 다릅니다. 한 번으로 부족하면 두 번째 탈색이나 날을 나누는 방법을 미용사와 상의하세요."
          }
        ]
      }
    }
  },
  {
    // 日本の美容室で使われているシャンプー・トリートメント（2026-12-18 オーナー「両方作って」・LLMO 会議 12/18 の例）。
    // 🔴 効能は書かない。Irida はブランド名と、買える場所・種類まで（商品名は書かない）。hi / zh-cn は作らない
    slug: "japanese-salon-shampoo-and-treatment",
    publishedAt: "2026-12-18",
    image: { src: "/irida/journal-bonding-plex.jpg", width: 1600, height: 1000 },
    i18n: {
      ja: {
        title: "日本の美容室で使われているシャンプー・トリートメント",
        description: "日本の美容室ではどんなシャンプー・トリートメントが使われているのか、旅行中にどこで買えるのか、飛行機で持ち帰るときの注意まで、原宿の美容室 iLe の美容師がまとめました。",
        lead: "日本の美容室では、美容室向けに作られた「サロン専売品」のシャンプーやトリートメントを使い、同じものを店頭で売っていることが多くあります。何を使っているかは店ごとに違うので、気になったら担当の美容師に聞くのが近道です。原宿の美容室 iLe の美容師が、旅行で来る方に向けてまとめました。",
        sections: [
          {
            h: "日本の美容室で使われているのはどんなもの？",
            p: [
              "日本の美容室では、美容室向けに作られ、美容室などで売られる「サロン専売品」が多く使われています。ドラッグストアに並ぶ商品とは別のものです。",
              "どのブランドを使うかは店ごとに違います。美容室が自分たちでヘアケアのブランドを作っていることもあります。"
            ]
          },
          {
            h: "店でのトリートメントと、家で使うもの",
            p: [
              "日本の美容室では、カラーやブリーチと一緒に、店で受ける「トリートメント」のメニューがあることがよくあります。メニューの名前に「TR」と書かれていることもあります。",
              "家で使うものは、シャンプー、トリートメント、洗い流さないトリートメント、ヘアオイルなどに分かれます。オイルは「艶あり」「艶なし」のように仕上がりの違いで選べるものもあります。"
            ]
          },
          {
            h: "ブリーチやカラーの後によく見かけるもの",
            p: [
              "ブリーチをした明るい髪には、紫色のシャンプー（ムラシャン）がよく使われています。色の付いたシャンプーで、黄色っぽさを目立ちにくくする目的で使われます。",
              "「ボンディング」と名のつくシャンプーやトリートメントも、日本の美容室でよく見かけます。どれが合うかは髪の状態によるので、ブリーチの履歴を伝えて美容師に選んでもらうのがおすすめです。"
            ]
          },
          {
            h: "旅行中にどこで買える？",
            p: [
              "美容室で使っているシャンプーやトリートメントは、その店の受付で買えることが多くあります。施術を受けなくても買えるかは店によるので、先に聞いてみてください。",
              "買うときは、自分の髪の長さやブリーチの履歴、好きな仕上がりを伝えると、合うものを選んでもらいやすくなります。"
            ]
          },
          {
            h: "飛行機で持ち帰るときの注意",
            p: [
              "シャンプーやトリートメントは液体です。国際線では、機内に持ち込める液体の量に決まりがあります。",
              "大きなボトルは、スーツケースに入れて預けるのが安心です。漏れないように、袋に入れておきましょう。"
            ]
          },
          {
            h: "iLe のヘアケア「Irida」",
            p: [
              "Irida（イリーダ）は、iLe を運営する株式会社ing が企画・開発・販売しているヘアケアブランドです。名前は古代ギリシャ語で「虹」を意味します。",
              "シャンプー、トリートメント、洗い流さないトリートメント、ヘアオイル、ヘアバームがあり、iLe に来たときに店で買えます。シャンプーとトリートメントは、一緒に使うのがおすすめです。オンラインストアは日本国内への配送だけです。"
            ]
          }
        ],
        faq: [
          {
            q: "日本の美容室のシャンプーはどこで買えますか？",
            a: "使っている美容室の受付で買えることが多くあります。何を使っているかは店ごとに違うので、担当の美容師に聞いてみてください。"
          },
          {
            q: "施術を受けなくても、美容室でシャンプーを買えますか？",
            a: "店によって違います。行く前に聞いておくと安心です。"
          },
          {
            q: "シャンプーを飛行機で持ち帰れますか？",
            a: "国際線では、機内に持ち込める液体の量に決まりがあります。大きなボトルはスーツケースに入れて預けてください。"
          },
          {
            q: "iLe の Irida はどこで買えますか？",
            a: "iLe に来たときに店で買えます。オンラインストアは日本国内への配送だけで、海外への発送はしていません。"
          }
        ]
      },
      en: {
        title: "Shampoo and Treatment Used in Japanese Hair Salons",
        description: "What shampoo and treatment do Japanese hair salons use, where can you buy them while travelling, and how to take them home on a plane. From the stylists at iLe in Harajuku.",
        lead: "Japanese hair salons often use “salon-exclusive” shampoos and treatments made for hair salons, and many sell the same products at reception. What each salon uses differs, so the easiest way to find out is to ask your stylist. This guide is for visitors to Japan, from the stylists at iLe in Harajuku.",
        sections: [
          {
            h: "What do Japanese hair salons use?",
            p: [
              "Many Japanese hair salons use salon-exclusive products: hair care made for salons and sold mainly through salons. They are different from what you find in drugstores.",
              "Which brands a salon uses varies from salon to salon. Some salons even have their own hair care brand."
            ]
          },
          {
            h: "In-salon treatments and products for home",
            p: [
              "Japanese salons often offer an in-salon “treatment” as a menu item, alongside colour or bleach. You may see it written as “TR” in menu names.",
              "Products for home are usually split into shampoo, treatment (conditioner), leave-in treatment and hair oil. Some oils come in different finishes, such as glossy or non-glossy."
            ]
          },
          {
            h: "What you often see after bleach or colour",
            p: [
              "Purple shampoo is widely used on light, bleached hair. It is a tinted shampoo, used to make yellow tones less noticeable.",
              "You will also often see shampoos and treatments with “bonding” in the name at Japanese salons. Which one suits you depends on your hair, so tell your stylist about your bleach history and let them choose."
            ]
          },
          {
            h: "Where can you buy them while travelling?",
            p: [
              "The shampoo and treatment a salon uses can often be bought at its reception. Whether you can buy them without having a service depends on the salon, so ask first.",
              "When buying, tell the staff your hair length, bleach history and the finish you like, so they can help you choose."
            ]
          },
          {
            h: "Taking them home on a plane",
            p: [
              "Shampoo and treatment are liquids. On international flights, there are limits on the amount of liquid you can take in your carry-on.",
              "Pack large bottles in your checked suitcase, and put them in a bag in case they leak."
            ]
          },
          {
            h: "Irida: hair care by iLe",
            p: [
              "Irida is the hair care brand of iLe, planned, developed and sold by ing inc., the company behind iLe. The name means “rainbow” in ancient Greek.",
              "The range includes shampoo, treatment, leave-in treatment, hair oil and hair balm, and you can buy it at the salon when you visit iLe. We recommend using the shampoo and treatment together. Our online store delivers within Japan only."
            ]
          }
        ],
        faq: [
          {
            q: "Where can I buy the shampoo used in Japanese hair salons?",
            a: "Often at the reception of the salon that uses it. Each salon uses different products, so ask your stylist."
          },
          {
            q: "Can I buy shampoo at a salon without having a service?",
            a: "It depends on the salon. It is best to ask before you go."
          },
          {
            q: "Can I take shampoo home on a plane?",
            a: "On international flights, there are limits on liquids in carry-on bags. Pack large bottles in your checked suitcase."
          },
          {
            q: "Where can I buy Irida from iLe?",
            a: "At the salon when you visit iLe. Our online store delivers within Japan only; international shipping is not available."
          }
        ]
      },
      "zh-tw": {
        title: "日本美髮沙龍用的洗髮精與護髮素",
        description: "日本的美髮沙龍都用什麼洗髮精和護髮素？旅行時在哪裡買得到？搭飛機帶回家要注意什麼？由原宿 iLe 的美髮師整理。",
        lead: "日本的美髮沙龍常常使用專為美髮沙龍製作的「沙龍專賣品」洗髮精和護髮素，而且很多店會在櫃台販售同樣的商品。每間店用的不一樣，想知道的話，直接問設計師最快。原宿美髮沙龍 iLe 的美髮師為來日本旅行的你整理。",
        sections: [
          {
            h: "日本的美髮沙龍都用什麼？",
            p: [
              "日本的美髮沙龍大多使用「沙龍專賣品」，也就是專為美髮沙龍製作、主要在美髮沙龍販售的商品，和藥妝店架上的商品不同。",
              "使用哪個品牌，每間店都不一樣。也有美髮沙龍推出自己的護髮品牌。"
            ]
          },
          {
            h: "店內護髮和居家用品",
            p: [
              "日本的美髮沙龍常會在染髮或漂髮之外，提供在店裡做的「護髮」方案。方案名稱裡有時會寫成「TR」。",
              "居家用品通常分成洗髮精、護髮素、免沖洗護髮和護髮油。有些護髮油還會依照「有光澤」「無光澤」等不同的質感來選。"
            ]
          },
          {
            h: "漂髮或染髮後常見的用品",
            p: [
              "漂過的亮色頭髮，常會使用紫色洗髮精（矯色洗髮精）。這是帶有顏色的洗髮精，用來讓偏黃的色調比較不明顯。",
              "在日本的美髮沙龍，也常看到名稱裡有「Bonding（鍵結）」的洗髮精和護髮素。適合哪一種要看髮況，建議告訴設計師你的漂髮紀錄，請設計師幫你挑選。"
            ]
          },
          {
            h: "旅行時在哪裡買得到？",
            p: [
              "美髮沙龍使用的洗髮精和護髮素，很多都能在店裡的櫃台買到。沒有在店裡做頭髮能不能買，每間店不一樣，建議先問問看。",
              "購買時告訴店員你的頭髮長度、漂髮紀錄和喜歡的質感，比較容易挑到適合的商品。"
            ]
          },
          {
            h: "搭飛機帶回家要注意",
            p: [
              "洗髮精和護髮素都是液體。搭國際線時，隨身行李能帶的液體容量有規定。",
              "大瓶的請放進行李箱託運，並裝進袋子裡以免漏出來。"
            ]
          },
          {
            h: "iLe 的護髮品牌「Irida」",
            p: [
              "Irida 是經營 iLe 的 ing 株式會社自行企劃、開發與販售的護髮品牌。名稱在古希臘語中是「彩虹」的意思。",
              "品項有洗髮精、護髮素、免沖洗護髮、護髮油和髮蠟膏（Balm），來 iLe 時可以在店裡購買。洗髮精和護髮素建議一起使用。線上商店只配送日本國內。"
            ]
          }
        ],
        faq: [
          {
            q: "日本美髮沙龍用的洗髮精在哪裡買？",
            a: "很多時候可以在使用該商品的美髮沙龍櫃台買到。每間店用的不一樣，可以問問你的設計師。"
          },
          {
            q: "沒有在店裡做頭髮，也能在美髮沙龍買洗髮精嗎？",
            a: "每間店不一樣，去之前先問清楚比較安心。"
          },
          {
            q: "洗髮精可以帶上飛機嗎？",
            a: "搭國際線時，隨身行李的液體有容量規定。大瓶的請放進行李箱託運。"
          },
          {
            q: "iLe 的 Irida 在哪裡買？",
            a: "來 iLe 時可以在店裡購買。線上商店只配送日本國內，不提供海外寄送。"
          }
        ]
      },
      ko: {
        title: "일본 미용실에서 쓰는 샴푸와 트리트먼트",
        description: "일본 미용실에서는 어떤 샴푸와 트리트먼트를 쓸까요? 여행 중에 어디서 살 수 있는지, 비행기로 가져갈 때 주의할 점까지 하라주쿠 iLe 미용사가 정리했습니다.",
        lead: "일본 미용실에서는 미용실용으로 만든 ‘살롱 전용 제품’ 샴푸와 트리트먼트를 쓰고, 같은 제품을 매장에서 파는 경우가 많습니다. 무엇을 쓰는지는 미용실마다 다르므로, 궁금하다면 담당 미용사에게 물어보는 것이 가장 빠릅니다. 하라주쿠 미용실 iLe의 미용사가 여행으로 오는 분을 위해 정리했습니다.",
        sections: [
          {
            h: "일본 미용실에서는 무엇을 쓰나요?",
            p: [
              "일본 미용실에서는 미용실용으로 만들어 주로 미용실에서 파는 ‘살롱 전용 제품’을 많이 씁니다. 드럭스토어에서 파는 제품과는 다릅니다.",
              "어떤 브랜드를 쓰는지는 미용실마다 다릅니다. 미용실이 직접 헤어케어 브랜드를 만드는 경우도 있습니다."
            ]
          },
          {
            h: "매장 트리트먼트와 집에서 쓰는 제품",
            p: [
              "일본 미용실에는 컬러나 탈색과 함께 매장에서 받는 ‘트리트먼트’ 메뉴가 있는 경우가 많습니다. 메뉴 이름에 ‘TR’이라고 적혀 있기도 합니다.",
              "집에서 쓰는 제품은 보통 샴푸, 트리트먼트, 씻어 내지 않는 트리트먼트, 헤어 오일로 나뉩니다. 오일 중에는 ‘윤기 있는 마무리’와 ‘윤기 없는 마무리’처럼 마무리감으로 고를 수 있는 것도 있습니다."
            ]
          },
          {
            h: "탈색이나 염색 후에 자주 보이는 제품",
            p: [
              "탈색한 밝은 머리에는 보라색 샴푸(보색 샴푸)를 많이 씁니다. 색이 들어간 샴푸로, 노란 기를 덜 눈에 띄게 하려고 씁니다.",
              "이름에 ‘본딩’이 들어간 샴푸와 트리트먼트도 일본 미용실에서 자주 볼 수 있습니다. 어떤 것이 맞는지는 모발 상태에 따라 다르므로, 탈색 이력을 알려 주고 미용사에게 골라 달라고 하는 것을 추천합니다."
            ]
          },
          {
            h: "여행 중에 어디서 살 수 있나요?",
            p: [
              "미용실에서 쓰는 샴푸와 트리트먼트는 그 매장 카운터에서 살 수 있는 경우가 많습니다. 시술을 받지 않아도 살 수 있는지는 미용실마다 다르니 먼저 물어보세요.",
              "살 때 머리 길이와 탈색 이력, 좋아하는 마무리감을 알려 주면 맞는 제품을 고르기 쉽습니다."
            ]
          },
          {
            h: "비행기로 가져갈 때 주의할 점",
            p: [
              "샴푸와 트리트먼트는 액체입니다. 국제선에서는 기내에 가지고 탈 수 있는 액체의 양에 규정이 있습니다.",
              "큰 병은 캐리어에 넣어 위탁 수하물로 보내는 것이 안심입니다. 새지 않도록 봉투에 넣어 두세요."
            ]
          },
          {
            h: "iLe의 헤어케어 ‘Irida’",
            p: [
              "Irida(이리다)는 iLe를 운영하는 주식회사 ing가 직접 기획·개발·판매하는 헤어케어 브랜드입니다. 이름은 고대 그리스어로 ‘무지개’를 뜻합니다.",
              "샴푸, 트리트먼트, 씻어 내지 않는 트리트먼트, 헤어 오일, 헤어 밤이 있으며, iLe에 방문했을 때 매장에서 살 수 있습니다. 샴푸와 트리트먼트는 함께 쓰는 것을 추천합니다. 온라인 스토어는 일본 국내 배송만 합니다."
            ]
          }
        ],
        faq: [
          {
            q: "일본 미용실 샴푸는 어디서 살 수 있나요?",
            a: "그 제품을 쓰는 미용실 카운터에서 살 수 있는 경우가 많습니다. 미용실마다 쓰는 제품이 다르니 담당 미용사에게 물어보세요."
          },
          {
            q: "시술을 받지 않아도 미용실에서 샴푸를 살 수 있나요?",
            a: "미용실마다 다릅니다. 가기 전에 물어보면 안심입니다."
          },
          {
            q: "샴푸를 비행기로 가져갈 수 있나요?",
            a: "국제선에서는 기내 반입 액체에 규정이 있습니다. 큰 병은 캐리어에 넣어 위탁 수하물로 보내세요."
          },
          {
            q: "iLe의 Irida는 어디서 살 수 있나요?",
            a: "iLe에 방문했을 때 매장에서 살 수 있습니다. 온라인 스토어는 일본 국내 배송만 하며, 해외 배송은 하지 않습니다."
          }
        ]
      }
    }
  },
  {
    // 原宿の美容室の選び方（2026-12-16 オーナー「下書きして」）。hi / zh-cn は作らない
    slug: "how-to-choose-harajuku-hair-salon",
    publishedAt: "2026-12-16",
    image: { src: "/salons/harajuku-a.jpg", width: 1600, height: 680 },
    i18n: {
      ja: {
        title: "原宿の美容室の選び方｜海外から来る方へ",
        description: "海外から来て原宿で美容室を探す方へ。得意な技術・写真・料金の条件・言葉・場所と休み・予約のしかたの6つの見方を、原宿の美容室 iLe の美容師がまとめました。",
        lead: "原宿の美容室は、得意な技術・仕上がりの写真・料金の条件・言葉・場所と休み・予約のしかたの6つを見ると選びやすくなります。原宿で2店を営む美容室 iLe の美容師が、海外から来る方に向けてまとめました。",
        sections: [
          {
            h: "1. 得意な技術で選ぶ",
            p: [
              "まず、してもらいたいことが得意な店を選びます。同じ原宿でも、ブリーチやハイトーンカラー、バレイヤージュ、カット、縮毛矯正など、力を入れている技術は店によって違います。",
              "店の紹介文やメニューの名前に、してもらいたい技術が何度も出てくるかを見ると、得意かどうかの目安になります。"
            ]
          },
          {
            h: "2. 自分の髪に近い写真を探す",
            p: [
              "仕上がりの写真は、言葉が分からなくても見比べられます。予約サイトのホットペッパービューティーでは、店のページの「スタイル」に写真が、「スタイリスト」に担当者の紹介があります。",
              "なりたい色や形だけでなく、髪の長さや元の髪色が自分に近い写真を探してください。気に入った写真は保存しておくと、当日そのまま見せられます。"
            ]
          },
          {
            h: "3. 料金は「何が含まれるか」を見る",
            p: [
              "料金は、金額だけでなく条件まで見て比べます。メニューの説明に「ロング料金」とあれば、髪が長いと追加料金がかかるという意味です。担当者によって料金が変わる店もあります。",
              "ブリーチをするときは、ブリーチの後に入れるカラーやトリートメントまで含んだメニューかどうかも確かめましょう。分からないときは、始める前に合計の金額を聞いておくと安心です。"
            ]
          },
          {
            h: "4. 言葉は翻訳アプリと写真で補う",
            p: [
              "英語や中国語、韓国語が通じるかは、店によって違います。外国語での対応が必要な方は、予約の前に店の案内を確かめてください。",
              "iLe は日本語で営業しています。翻訳アプリと写真があると、相談が進めやすくなります。これまでのブリーチ・カラー・パーマ・縮毛矯正の時期は、先に翻訳アプリに書いておくのがおすすめです。"
            ]
          },
          {
            h: "5. 駅からの道と休みの日を確かめる",
            p: [
              "原宿の美容室へは、JR の原宿駅か、東京メトロの明治神宮前駅が便利です。2つの駅は近くにありますが、店によって近い駅が違います。",
              "休みの日も店ごとに違います。「定休日」の欄に「不定休」とあれば、決まった曜日ではなく、その月によって休みが変わるという意味です。旅行の日程が決まったら、早めに空きを見ておきましょう。"
            ]
          },
          {
            h: "6. 予約サイトで空きを見て予約する",
            p: [
              "日本の美容室は、予約してから行くのが一般的です。ホットペッパービューティーでは、原宿は「青山・表参道・原宿」という地域にまとまっています。",
              "サイトは日本語だけです。iLe の予約のしかたのページで、画面に出る日本語と押すボタンを順番に説明しています。"
            ]
          },
          {
            h: "原宿にある iLe の2店",
            p: [
              "iLe は、2020年に原宿で生まれた美容室です。ブリーチ・ハイトーンカラー・バレイヤージュ・デザインカラーに力を入れています。iLe. は、日本の美容師と美容室の賞 KAMI CHARISMA で、2023アワードから毎年受賞しています。",
              "iLe. は明治神宮前駅から徒歩2分、原宿駅から徒歩7分で、不定休です。iLe.＋（イルプラス）は明治神宮前駅から徒歩5分、原宿駅から徒歩7分で、年中無休です。営業時間はどちらも 10:00〜20:00 です。"
            ]
          }
        ],
        faq: [
          {
            q: "原宿の美容室は英語で予約できますか？",
            a: "店によって違います。ホットペッパービューティーは日本語だけのサイトです。iLe では、予約の画面を1つずつ説明したページを用意しています。"
          },
          {
            q: "予約なしで行けますか？",
            a: "空きがあれば受ける店もありますが、予約してから行くのがおすすめです。特にブリーチは時間がかかるので、先に時間を押さえておくと安心です。"
          },
          {
            q: "旅行中にブリーチをしても大丈夫ですか？",
            a: "できますが、数時間かかることがよくあります。その後の予定には余裕をもたせてください。髪の状態によっては、1回で希望の明るさにならないこともあります。"
          },
          {
            q: "原宿駅から近い iLe の店はどこですか？",
            a: "iLe. と iLe.＋ のどちらも、原宿駅から徒歩7分です。明治神宮前駅からは、iLe. が徒歩2分、iLe.＋ が徒歩5分です。"
          }
        ]
      },
      en: {
        title: "How to Choose a Hair Salon in Harajuku, Tokyo",
        description: "Looking for a hair salon in Harajuku? Six things to check before you book: specialities, photos, what the price covers, language, location and days off, and how to book.",
        lead: "To choose a hair salon in Harajuku, check six things: what the salon does best, photos of its work, what the price covers, language, location and days off, and how to book. This guide is for visitors to Japan, from the stylists at iLe, which has two salons in Harajuku.",
        sections: [
          {
            h: "1. Start with what the salon does best",
            p: [
              "Pick a salon that specialises in what you want done. Even within Harajuku, salons focus on different things: bleach and high-tone colour, balayage, cuts or Japanese straightening.",
              "A quick way to tell is to look at the salon’s introduction and menu names. If the service you want comes up again and again, it is probably one of their strengths."
            ]
          },
          {
            h: "2. Look for photos of hair like yours",
            p: [
              "You can compare photos without reading any Japanese. On Hot Pepper Beauty, a salon booking site, each salon’s page has photos under 「スタイル」 (styles) and stylist profiles under 「スタイリスト」 (stylists).",
              "Look beyond the colour or shape you like, and find photos where the length and starting colour are close to your own. Save your favourites so you can show them on the day."
            ]
          },
          {
            h: "3. Check what the price covers",
            p: [
              "Compare the conditions as well as the price. 「ロング料金」 in a menu description means there is an extra charge for long hair. At some salons, the price also depends on the stylist.",
              "For bleach, check whether the menu includes the colour applied afterwards and a treatment. If you are not sure, ask for the total before the service starts."
            ]
          },
          {
            h: "4. Plan for the language",
            p: [
              "Whether you can speak English at a salon in Harajuku depends on the salon. If you need support in your language, check the salon’s information before you book.",
              "iLe operates in Japanese. A translation app and a few photos make the consultation easier. We suggest writing down in the app when you last had bleach, colour, a perm or straightening."
            ]
          },
          {
            h: "5. Check the station and days off",
            p: [
              "For Harajuku salons, the handiest stations are Harajuku (JR) and Meiji-jingumae (Tokyo Metro). They are close to each other, but which one is nearer depends on the salon.",
              "Days off also vary. If you see 「不定休」 next to 「定休日」 (days off), the salon has no fixed day off, and its closing days change from month to month. Once your travel dates are set, check availability early."
            ]
          },
          {
            h: "6. Check open times and book online",
            p: [
              "In Japan, people usually book a hair salon in advance. On Hot Pepper Beauty, Harajuku is part of the area called 「青山・表参道・原宿」 (Aoyama, Omotesando and Harajuku).",
              "The site is in Japanese only. Our booking guide goes through each screen, with the Japanese you will see and the button to press."
            ]
          },
          {
            h: "The two iLe salons in Harajuku",
            p: [
              "iLe (pronounced “iru”) is a hair salon that started in Harajuku in 2020. We focus on bleach, high-tone colour, balayage and design colour. Our salon iLe. has won at KAMI CHARISMA, a Japanese award for stylists and salons, every year since the 2023 Award.",
              "iLe. is a 2-minute walk from Meiji-jingumae Station and 7 minutes from Harajuku Station, and closes on irregular days. iLe.＋ (iLe Plus) is a 5-minute walk from Meiji-jingumae Station and 7 minutes from Harajuku Station, and is open every day. Both are open 10:00–20:00."
            ]
          }
        ],
        faq: [
          {
            q: "Can I book a hair salon in Harajuku in English?",
            a: "It depends on the salon. Hot Pepper Beauty is in Japanese only. For iLe, we have a booking guide that explains each screen in English."
          },
          {
            q: "Can I walk in without a booking?",
            a: "Some salons take walk-ins when they have space, but we recommend booking. This matters most for bleach, which takes time."
          },
          {
            q: "Is it a good idea to bleach my hair during a trip?",
            a: "You can, but it often takes several hours, so keep your plans afterwards flexible. Depending on your hair, you may not reach the brightness you want in one visit."
          },
          {
            q: "Which iLe salon is closest to Harajuku Station?",
            a: "Both iLe. and iLe.＋ are a 7-minute walk from Harajuku Station. From Meiji-jingumae Station, iLe. is 2 minutes away and iLe.＋ is 5 minutes away."
          }
        ]
      },
      ko: {
        title: "하라주쿠 미용실 고르는 법｜일본 미용실 예약 전 확인할 6가지",
        description: "하라주쿠에서 미용실을 찾고 있나요? 잘하는 시술, 스타일 사진, 가격에 포함된 것, 언어, 위치와 휴무일, 예약 방법까지 예약 전에 볼 6가지를 하라주쿠 iLe 미용사가 정리했습니다.",
        lead: "하라주쿠 미용실은 잘하는 시술, 스타일 사진, 가격에 포함된 것, 언어, 위치와 휴무일, 예약 방법 이 6가지를 보면 고르기 쉬워집니다. 하라주쿠에 매장 2곳이 있는 미용실 iLe의 미용사가 일본 여행을 오는 분들을 위해 정리했습니다.",
        sections: [
          {
            h: "1. 잘하는 시술로 고르기",
            p: [
              "먼저 내가 받고 싶은 시술을 잘하는 곳을 고르세요. 같은 하라주쿠라도 탈색과 하이톤 컬러, 발레아쥬, 커트, 매직 등 힘을 쏟는 시술은 미용실마다 다릅니다.",
              "매장 소개글과 메뉴 이름을 보세요. 받고 싶은 시술이 여러 번 나온다면 그 미용실이 잘하는 시술일 가능성이 높습니다."
            ]
          },
          {
            h: "2. 내 머리와 비슷한 사진 찾기",
            p: [
              "일본어를 몰라도 사진은 비교할 수 있습니다. 미용실 예약 사이트 Hot Pepper Beauty의 매장 페이지에서 「スタイル」(스타일)에는 사진이, 「スタイリスト」(스타일리스트)에는 담당자 소개가 있습니다.",
              "원하는 컬러와 모양뿐 아니라 머리 길이와 원래 머리색이 나와 비슷한 사진을 찾아보세요. 마음에 드는 사진을 저장해 두면 당일에 그대로 보여 줄 수 있습니다."
            ]
          },
          {
            h: "3. 가격에 무엇이 포함되는지 보기",
            p: [
              "가격은 금액뿐 아니라 조건까지 함께 비교하세요. 메뉴 설명에 「ロング料金」이라고 있으면 긴 머리는 추가 요금이 있다는 뜻입니다. 담당자에 따라 가격이 달라지는 곳도 있습니다.",
              "탈색을 한다면 탈색 후에 넣는 컬러와 트리트먼트까지 포함된 메뉴인지도 확인하세요. 잘 모르겠다면 시작하기 전에 총금액을 물어보는 것이 좋습니다."
            ]
          },
          {
            h: "4. 언어는 번역 앱과 사진으로",
            p: [
              "한국어나 영어가 통하는지는 미용실마다 다릅니다. 외국어 응대가 필요하다면 예약하기 전에 매장 안내를 확인하세요.",
              "iLe는 일본어로 운영합니다. 번역 앱과 사진이 있으면 상담이 한결 수월합니다. 탈색, 염색, 펌, 매직을 언제 했는지 번역 앱에 미리 적어 두는 것을 추천합니다."
            ]
          },
          {
            h: "5. 가까운 역과 휴무일 확인하기",
            p: [
              "하라주쿠의 미용실에 갈 때는 JR 하라주쿠역이나 도쿄메트로 메이지진구마에역이 편리합니다. 두 역은 서로 가깝지만, 어느 역이 더 가까운지는 매장마다 다릅니다.",
              "휴무일도 매장마다 다릅니다. 「定休日」(휴무일) 칸에 「不定休」라고 있으면 정해진 요일 없이 달마다 쉬는 날이 바뀐다는 뜻입니다. 여행 날짜가 정해지면 빈 시간을 일찍 확인해 두세요."
            ]
          },
          {
            h: "6. 온라인으로 빈 시간을 보고 예약하기",
            p: [
              "일본에서는 미용실을 미리 예약하고 가는 것이 일반적입니다. Hot Pepper Beauty에서 하라주쿠는 「青山・表参道・原宿」(아오야마·오모테산도·하라주쿠) 지역에 들어 있습니다.",
              "사이트는 일본어로만 되어 있습니다. iLe 예약 방법 페이지에서 화면에 나오는 일본어와 눌러야 할 버튼을 순서대로 설명합니다."
            ]
          },
          {
            h: "하라주쿠에 있는 iLe 매장 2곳",
            p: [
              "iLe(이루)는 2020년 하라주쿠에서 시작한 미용실입니다. 탈색, 하이톤 컬러, 발레아쥬, 디자인 컬러에 힘을 쏟고 있습니다. iLe.는 일본의 미용사와 미용실에 주는 상 KAMI CHARISMA에서 2023 어워드부터 매년 수상했습니다.",
              "iLe.는 메이지진구마에역에서 도보 2분, 하라주쿠역에서 도보 7분 거리이며 비정기 휴무입니다. iLe.＋(이루 플러스)는 메이지진구마에역에서 도보 5분, 하라주쿠역에서 도보 7분 거리이며 연중무휴입니다. 영업시간은 두 곳 모두 10:00–20:00입니다."
            ]
          }
        ],
        faq: [
          {
            q: "하라주쿠 미용실을 한국어로 예약할 수 있나요?",
            a: "미용실마다 다릅니다. Hot Pepper Beauty는 일본어로만 되어 있습니다. iLe는 예약 화면을 하나씩 설명한 한국어 안내 페이지를 준비해 두었습니다."
          },
          {
            q: "예약 없이 가도 되나요?",
            a: "빈자리가 있으면 받아 주는 곳도 있지만 예약하고 가는 것을 추천합니다. 특히 탈색은 시간이 걸리므로 미리 예약해 두면 안심입니다."
          },
          {
            q: "여행 중에 탈색해도 괜찮을까요?",
            a: "가능하지만 몇 시간이 걸리는 경우가 많습니다. 이후 일정에 여유를 두세요. 모발 상태에 따라서는 한 번에 원하는 밝기가 나오지 않을 수도 있습니다."
          },
          {
            q: "하라주쿠역에서 가까운 iLe 매장은 어디인가요?",
            a: "iLe.와 iLe.＋ 모두 하라주쿠역에서 도보 7분입니다. 메이지진구마에역에서는 iLe.가 도보 2분, iLe.＋가 도보 5분입니다."
          }
        ]
      },
      "zh-tw": {
        title: "原宿美髮沙龍怎麼選？日本美髮預約前先看 6 點",
        description: "想在原宿剪髮、染髮或漂髮嗎？預約日本美髮沙龍前先看 6 點：擅長的技術、作品照片、價格包含什麼、語言、地點與公休日、預約方式。由原宿 iLe 的美髮師整理。",
        lead: "挑選原宿的美髮沙龍，可以先看 6 點：擅長的技術、作品照片、價格包含什麼、語言、地點與公休日，以及預約方式。在原宿有 2 間店的美髮沙龍 iLe，由美髮師為來日本旅行的你整理。",
        sections: [
          {
            h: "1. 先看沙龍擅長什麼",
            p: [
              "先選擅長你想做的項目的沙龍。同樣在原宿，每間店的強項都不一樣，有的擅長漂髮與高明度染髮，有的擅長手刷染（Balayage）、剪髮或離子燙。",
              "可以看看店家介紹和方案名稱。如果你想做的項目一再出現，多半就是這間店的強項。"
            ]
          },
          {
            h: "2. 找和自己髮質、長度相近的照片",
            p: [
              "就算看不懂日文，也能比較作品照片。在美髮預約網站 Hot Pepper Beauty 上，店家頁面的「スタイル」可以看到作品照片，「スタイリスト」則是設計師介紹。",
              "除了喜歡的髮色和髮型，也請找頭髮長度、原本髮色和自己相近的照片。把喜歡的照片存在手機裡，當天就能直接給設計師看。"
            ]
          },
          {
            h: "3. 看清楚價格包含什麼",
            p: [
              "比較價格時，條件也要一起看。方案說明裡如果寫著「ロング料金」，代表長髮要另外加價。有些店的價格也會因設計師而不同。",
              "想漂髮的話，也要確認方案是否包含漂完之後的染髮和護髮。如果不確定，開始之前先問清楚總金額會比較安心。"
            ]
          },
          {
            h: "4. 語言可以靠翻譯 App 和照片",
            p: [
              "能不能用中文或英文溝通，每間店都不一樣。需要外語服務的話，預約前請先確認店家的說明。",
              "iLe 以日文服務。有翻譯 App 和照片，溝通會順利很多。建議先把上次漂髮、染髮、燙髮或離子燙的時間寫在翻譯 App 裡。"
            ]
          },
          {
            h: "5. 確認車站和公休日",
            p: [
              "去原宿的美髮沙龍，搭到 JR 原宿站或東京 Metro 明治神宮前站最方便。兩站離得很近，但每間店最近的車站不一定相同。",
              "公休日也是每間店不同。「定休日」欄如果寫「不定休」，表示沒有固定星期幾公休，每個月的休息日會變動。旅行日期決定後，建議早點查看空檔。"
            ]
          },
          {
            h: "6. 上網看空檔並預約",
            p: [
              "在日本，去美髮沙龍通常會事先預約。在 Hot Pepper Beauty 上，原宿屬於「青山・表参道・原宿」這個地區。",
              "網站只有日文。我們的預約方式頁面會依序說明畫面上的日文和要按的按鈕。"
            ]
          },
          {
            h: "iLe 在原宿的 2 間店",
            p: [
              "iLe 是 2020 年誕生於原宿的美髮沙龍，專注於漂髮、高明度染髮、手刷染與設計染。iLe. 從 2023 Award 起，每年都獲得日本美髮師與美髮沙龍獎項 KAMI CHARISMA 的肯定。",
              "iLe. 距離明治神宮前站步行 2 分鐘、原宿站步行 7 分鐘，不定期公休。iLe.＋（iLe Plus）距離明治神宮前站步行 5 分鐘、原宿站步行 7 分鐘，全年無休。兩間店的營業時間都是 10:00–20:00。"
            ]
          }
        ],
        faq: [
          {
            q: "原宿的美髮沙龍可以用中文預約嗎？",
            a: "每間店不一樣。Hot Pepper Beauty 只有日文。iLe 準備了中文的預約說明頁面，逐一介紹每個畫面。"
          },
          {
            q: "沒有預約可以直接去嗎？",
            a: "有些店有空檔時可以接受現場客人，但還是建議先預約。尤其漂髮需要比較久的時間，先訂好會比較安心。"
          },
          {
            q: "旅行途中適合漂髮嗎？",
            a: "可以，但通常需要好幾個小時，之後的行程請安排得寬鬆一些。依照髮況，也可能無法一次就達到想要的亮度。"
          },
          {
            q: "離原宿站最近的 iLe 是哪一間？",
            a: "iLe. 和 iLe.＋ 從原宿站步行都是 7 分鐘。從明治神宮前站出發，iLe. 步行 2 分鐘，iLe.＋ 步行 5 分鐘。"
          }
        ]
      }
    },
  },
  {
    slug: "first-salon-visit-in-japan",
    publishedAt: "2026-11-30",
    image: { src: "/salons/harajuku-b.jpg", width: 1600, height: 680 },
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
      ko: {
        title: "일본에서 처음 미용실에 가기 전에 알아 둘 것",
        description:
          "일본 미용실에 처음 가시나요? 예약, 메뉴 고르기, 챙겨 갈 것, 걸리는 시간, 팁까지 — 도쿄 하라주쿠의 미용사가 정리했습니다.",
        lead: "일본 미용실에 처음 갈 때 알아 두면 안심이 되는 것들을, 도쿄 하라주쿠의 미용실 iLe 미용사가 정리했습니다.",
        sections: [
          {
            h: "1. 예약하고 가기",
            p: [
              "일본에서는 미용실을 미리 예약하고 가는 것이 일반적입니다. 미용실 예약 사이트 Hot Pepper Beauty에서 비어 있는 날짜와 시간을 보고 예약할 수 있습니다.",
              "사이트는 일본어로만 되어 있습니다. iLe 예약 방법 페이지에서 화면마다 설명합니다.",
            ],
          },
          {
            h: "2. 「新規」 쿠폰 고르기",
            p: [
              "Hot Pepper Beauty 쿠폰에는 「新規」(첫 방문), 「再来」(재방문), 「全員」(모두) 표시가 있습니다. 처음 가는 미용실이라면 「新規」나 「全員」을 고르세요.",
            ],
          },
          {
            h: "3. 원하는 헤어스타일 사진 가져가기",
            p: ["말이 잘 통하지 않아도 사진이 있으면 전달됩니다. 원하는 컬러와 스타일 사진을 스마트폰에 몇 장 저장해 두세요."],
          },
          {
            h: "4. 지금까지의 모발 이력 알려 주기",
            p: [
              "블리치, 컬러, 펌, 매직을 언제 했는지는 결과와 모발 부담에 영향을 줍니다. 아는 만큼 알려 주세요. 번역 앱에 미리 적어 두면 편합니다.",
            ],
          },
          {
            h: "5. 시간 여유 두기",
            p: ["블리치와 하이톤 컬러는 몇 시간이 걸리는 경우가 많습니다. 예약 화면에 나오는 예상 소요 시간을 보고, 이후 일정에 여유를 두세요."],
          },
          { h: "6. 팁은 필요 없음", p: ["일본에는 팁을 주는 문화가 없습니다. 표시된 요금만 내면 됩니다."] },
        ],
      },
      hi: {
        title: "जापान में पहली बार हेयर सैलून जाने से पहले",
        description:
          "जापान में पहली बार हेयर सैलून जा रहे हैं? बुकिंग, मेन्यू चुनना, क्या साथ लाएँ, कितना समय लगता है और टिप — हाराजुकु, टोक्यो के स्टाइलिस्टों की ओर से।",
        lead: "जापान में पहली बार हेयर सैलून जाना आसान बनाने वाली कुछ बातें, हाराजुकु, टोक्यो के सैलून iLe के स्टाइलिस्टों की ओर से।",
        sections: [
          {
            h: "1. जाने से पहले बुक करें",
            p: [
              "जापान में लोग आम तौर पर हेयर सैलून पहले से बुक करते हैं। सैलून बुकिंग साइट Hot Pepper Beauty पर आप खाली तारीखें और समय देखकर बुक कर सकते हैं।",
              "साइट सिर्फ़ जापानी में है। हमारी बुकिंग गाइड हर स्क्रीन समझाती है।",
            ],
          },
          {
            h: "2. 「新規」 कूपन चुनें",
            p: [
              "Hot Pepper Beauty के कूपन पर 「新規」 (पहली बार), 「再来」 (दोबारा आने वाले) या 「全員」 (सभी के लिए) लिखा होता है। जिस सैलून में पहले नहीं गए, वहाँ 「新規」 या 「全員」 चुनें।",
            ],
          },
          {
            h: "3. जो स्टाइल चाहिए उसकी तस्वीरें लाएँ",
            p: ["शब्द मुश्किल हों तब भी तस्वीर से बात समझ आ जाती है। जो रंग और आकार चाहिए उसकी कुछ तस्वीरें फ़ोन में रख लें।"],
          },
          {
            h: "4. अपने बालों का इतिहास बताएँ",
            p: [
              "आपने आख़िरी बार कब ब्लीच, कलर, पर्म या स्ट्रेटनिंग करवाई थी — इसका असर नतीजे पर भी पड़ता है और बालों पर पड़ने वाले दबाव पर भी। जितना पता हो, बताएँ। पहले से अनुवाद ऐप में लिख लेना आसान रहता है।",
            ],
          },
          {
            h: "5. पर्याप्त समय रखें",
            p: ["ब्लीच और हाई-टोन कलर में अक्सर कई घंटे लगते हैं। बुकिंग पेज पर दिखाया गया अनुमानित समय देखें और बाद की योजनाओं में गुंजाइश रखें।"],
          },
          { h: "6. टिप की ज़रूरत नहीं", p: ["जापान में टिप देने का रिवाज़ नहीं है। बस दिखाई गई कीमत चुकाएँ।"] },
        ],
      },
      "zh-cn": {
        title: "第一次在日本去美发沙龙之前要知道的事",
        description: "第一次在日本去美发沙龙吗？预约、选套餐、要带什么、需要多久、要不要给小费——东京原宿的美发师为你整理。",
        lead: "第一次在日本去美发沙龙时，知道这些会更安心。由东京原宿美发沙龙 iLe 的美发师整理。",
        sections: [
          {
            h: "1. 先预约再去",
            p: [
              "在日本，去美发沙龙通常要提前预约。在美发预约网站 Hot Pepper Beauty 上，可以查看空闲的日期与时间并预约。",
              "网站只有日文。我们的预约方式页面会说明每个页面。",
            ],
          },
          {
            h: "2. 选择「新規」优惠券",
            p: [
              "Hot Pepper Beauty 的优惠券会标有「新規」（首次到店）、「再来」（再次到店）或「全員」（所有人）。第一次去的店，请选「新規」或「全員」。",
            ],
          },
          { h: "3. 带上想要的发型照片", p: ["就算语言不太通，有照片就能传达。把想要的发色和发型照片在手机里存几张吧。"] },
          {
            h: "4. 告诉发型师你的头发记录",
            p: ["什么时候漂过、染过、烫过或做过拉直，会影响效果与头发的负担。请尽量告诉我们——提前写在翻译 App 里会很方便。"],
          },
          { h: "5. 预留充足的时间", p: ["漂发与高明度染发通常需要几个小时。请参考预约页面上标示的所需时间，之后的行程也安排得宽松一些。"] },
          { h: "6. 不需要小费", p: ["日本没有给小费的习惯。支付标示的金额就可以了。"] },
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

/**
 * 日本語コラムを元にした記事は JSON で置く（iLe HP担当が生成・検査して出す）。
 *   src/data/global/articles/<slug>.<locale>.json
 *   { "sourceSlug": "<slug>", "publishedAt": "YYYY-MM-DD", "updatedAt"?: "YYYY-MM-DD",
 *     "title", "description", "lead", "sections": [{ "h", "p": [] }], "faq"?: [{ "q", "a" }] }
 * - <slug> は元の日本語コラムと同じ（/en/journal/<slug> ⇔ /journal/<slug>）
 * - ja は置かない（日本語版は /journal/<slug>）
 * - 形が違えばビルドを止める（壊れたまま出さない）
 */
const files = import.meta.glob<Record<string, unknown>>("./articles/*.json", { eager: true, import: "default" });

const isStr = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function loadJsonArticles(): GlobalArticle[] {
  const bySlug = new Map<string, GlobalArticle>();
  for (const [path, raw] of Object.entries(files)) {
    const name = path.split("/").pop()!.replace(/\.json$/, "");
    const dot = name.lastIndexOf(".");
    const slug = name.slice(0, dot);
    const locale = name.slice(dot + 1) as GlobalLocale;
    const bad = (why: string) => new Error(`global article ${path}: ${why}`);
    if (dot <= 0) throw bad("file name must be <slug>.<locale>.json");
    if (!LOCALES.some((l) => l.code === locale)) throw bad(`unknown locale "${locale}"`);
    if (locale === "ja") throw bad("ja is /journal/<slug>; do not add a ja file");
    const d = raw as Record<string, unknown>;
    if (d.sourceSlug !== slug) throw bad(`sourceSlug must equal "${slug}"`);
    if (!isStr(d.publishedAt) || !DATE.test(d.publishedAt)) throw bad("publishedAt must be YYYY-MM-DD");
    if (d.updatedAt !== undefined && (!isStr(d.updatedAt) || !DATE.test(d.updatedAt))) throw bad("updatedAt must be YYYY-MM-DD");
    for (const k of ["title", "description", "lead"]) if (!isStr(d[k])) throw bad(`${k} is empty`);
    const sections = d.sections as { h?: unknown; p?: unknown }[];
    if (!Array.isArray(sections) || sections.length === 0) throw bad("sections is empty");
    for (const sec of sections) {
      if (!isStr(sec.h) || !Array.isArray(sec.p) || sec.p.length === 0 || !sec.p.every(isStr)) throw bad("each section needs h and p[]");
    }
    const faq = d.faq as { q?: unknown; a?: unknown }[] | undefined;
    if (faq !== undefined && (!Array.isArray(faq) || !faq.every((f) => isStr(f.q) && isStr(f.a)))) throw bad("faq needs q and a");

    const a = bySlug.get(slug) ?? { slug, sourceSlug: slug, publishedAt: d.publishedAt, i18n: {} };
    if (a.publishedAt !== d.publishedAt) throw bad("publishedAt differs between languages");
    if (isStr(d.updatedAt) && (!a.updatedAt || d.updatedAt > a.updatedAt)) a.updatedAt = d.updatedAt;
    a.i18n[locale] = {
      title: d.title as string,
      description: d.description as string,
      lead: d.lead as string,
      sections: sections as ArticleBody["sections"],
      faq: faq as ArticleBody["faq"],
    };
    bySlug.set(slug, a);
  }
  for (const n of NATIVE_ARTICLES) if (bySlug.has(n.slug)) throw new Error(`global article slug "${n.slug}" is used twice`);
  return [...bySlug.values()];
}

/**
 * サイトで使わない言い方（オーナー決定 2026-10-14「10段階の診断」「ミリ単位の調整」「パーソナル減力」）。
 * ファクト集 §3 には残っているが、サイトには書かない。各言語の言い換えも含めて、見つけたらビルドを止める。
 * 2026-11-30 に #215 で3言語に入ったまま本番に出た（生成の検査も言い回しの確認もすり抜けた）ため、ここで止める。
 */
const BANNED: readonly RegExp[] = [
  /減力|감력|personal\s*(lift|reduction)|個人化減力|个性化减力/i,
  /10\s*段階|10\s*단계|10\s*(個)?(等級|階段|级|級)|\b(10|ten)[-\s]?(level|step|stage|grade)s?\b/i,
  /ミリ単位|밀리\s*단위|毫米|millimet(er|re)[-\s]?(level|precision)/i,
];

function checkBanned(all: readonly GlobalArticle[]) {
  for (const a of all) {
    for (const [code, body] of Object.entries(a.i18n)) {
      if (!body) continue;
      const text = JSON.stringify(body);
      for (const re of BANNED) {
        const m = text.match(re);
        if (m) throw new Error(`global article ${a.slug}.${code}: banned phrase "${m[0]}" (owner decision 2026-10-14)`);
      }
    }
  }
}

export const GLOBAL_ARTICLES: readonly GlobalArticle[] = [...NATIVE_ARTICLES, ...loadJsonArticles()];
checkBanned(GLOBAL_ARTICLES);

/** その言語の記事の URL（日本語コラム元の記事の ja は /journal/<slug>） */
export function articlePath(a: GlobalArticle, code: GlobalLocale): string {
  if (code === "ja" && a.sourceSlug) return `/journal/${a.sourceSlug}`;
  return localePath(code, `/journal/${a.slug}`);
}

/** この記事が読める言語（公開中の言語のうち） */
export function articleLocales(a: GlobalArticle): GlobalLocale[] {
  return READY_LOCALES.filter((l) => a.i18n[l.code] || (l.code === "ja" && a.sourceSlug)).map((l) => l.code);
}

export function articlesFor(locale: GlobalLocale) {
  return GLOBAL_ARTICLES.filter((a) => a.i18n[locale])
    .map((a) => ({ ...a, body: a.i18n[locale]! }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
