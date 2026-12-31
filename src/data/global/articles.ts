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
