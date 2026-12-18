/**
 * /hair-history の「お悩み別の施術事例」（LLMO 確定施策⑦・2026-12-18）。
 *
 * 素材はオンラインサロン（iLe Academy）のケースワーク。オーナー 12/18「手で選ぶ感じで進めて！」
 * ＝オンサロ担当が手で選び、公式サイト用の短い文を新しく書く（自動では取り込まない）。
 *
 * 🔴 載せる前に必ず:
 *   - お客様ごとの掲載の同意を確かめ、その日付を consentConfirmedAt に入れる（無い事例はページに出ない）
 *   - 配合・薬剤名・工程の細かさは書かない（会員向けの内容を守る）。「必ず」「傷まない」と言い切らない
 *   - 施術前と仕上がりは同じ方の写真。顔が写るものは避ける
 *   - 担当店は ai-company/org/staff-public.json の salonSlug に合わせる
 * 🔴 このリポは public。同意が取れる前の事例（文・写真とも）をここへ入れない。
 */
import type { MicroCMSImage } from "~types/content";

export type HairCaseConcern =
  | "黒染め履歴"
  | "セルフカラー履歴"
  | "赤・暖色の残留"
  | "ブリーチ履歴のムラ"
  | "縮毛・パーマ"
  | "前の施術の履歴"
  | "白髪";

export type HairCase = {
  id: string;
  concern: HairCaseConcern;
  /** 見出し。お客様が聞く形の質問（例「黒染めを2回した髪でも、明るいオレンジにできる？」） */
  title: string;
  /** 1文目の答え（例「状態によってはできます。」）。店名・担当者名は書かない（担当欄に自動で出る） */
  answer: string;
  /** 施術前の履歴（いつ・何をしたか） */
  history: string;
  /** やったこと（配合・薬剤名・工程の細かさは書かない） */
  treatment: string;
  /** ブリーチの回数（記録で確かめられたときだけ。例「1回」「2回」「なし」） */
  bleachCount?: string;
  /** かかった時間（担当に確かめたものだけ） */
  duration?: string;
  /** 仕上がりの手触り（担当に確かめたものだけ） */
  texture?: string;
  /** この色を保つには（担当に確かめたものだけ） */
  care?: string;
  /** 担当者（src/data/stylists.ts の slug） */
  stylistSlug: string;
  before: MicroCMSImage & { alt: string };
  after: MicroCMSImage & { alt: string };
  /** お客様の掲載の同意を確かめた日（YYYY-MM-DD）。無い事例は出さない */
  consentConfirmedAt?: string;
  /** 元にしたオンサロのケースワーク（社内の控え。ページには出さない） */
  sourceNote?: string;
};

// 12/18 オーナー「同意は取れてます！」（オンサロ担当の会話・6人ともお顔を含めて掲載可・決定ログ登録済み）
export const hairCases: readonly HairCase[] = [
  {
    id: "black-dye-orange",
    concern: "黒染め履歴",
    title: "黒染めを2回した髪でも、明るいオレンジにできる？",
    answer: "状態によってはできます。黒染めを2回した髪を、オレンジに仕上げた事例です。",
    history: "半年前にほぼ白に近い金髪まで明るくし、その上から黒染めを2回。黒がどこまで取れるか分からない状態でした。",
    treatment: "黒が残っている所だけを見極め、一度で無理に上げず、2回に分けて明るくしました。最後にオレンジの色を重ねています。",
    bleachCount: "2回",
    duration: "約5〜6時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。オレンジは色が抜けやすいので、色付きのシャンプーやトリートメントで足すと長持ちしやすくなります。",
    stylistSlug: "sakai-motoki",
    before: { url: "/hair-cases/case-1-before.jpg", width: 720, height: 1280, alt: "黒染めで暗くなった肩上の髪（施術前・後ろから）" },
    after: { url: "/hair-cases/case-1-after.jpg", width: 720, height: 1280, alt: "明るいオレンジに仕上げた髪（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 最終の文）",
  },
  {
    id: "red-residue-milktea",
    concern: "赤・暖色の残留",
    title: "前のカラーの赤みが残っていても、ミルクティー色にできる？",
    answer: "状態によってはできます。赤みの残った髪を、ブリーチ1回でミルクティーベージュに仕上げた事例です。",
    history: "前に入れた色の赤みが残っていて、思った色にならない状態でした。",
    treatment: "ブリーチを1回して赤みを抜いてから、赤みを打ち消す色を重ね、くすみのないミルクティーベージュにしました。",
    bleachCount: "1回",
    duration: "約2〜3時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄みが出てきたら、紫色のカラーシャンプーを週に1〜2回使うと色が長持ちしやすくなります。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-2-before.jpg", width: 720, height: 1440, alt: "赤みの強い色が残ったボブ（施術前・後ろから）" },
    after: { url: "/hair-cases/case-2-after.jpg", width: 720, height: 1440, alt: "ミルクティーベージュに仕上げたボブ（仕上がり・後ろから）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 最終の文）",
  },
  {
    id: "self-color-black-dye",
    concern: "セルフカラー履歴",
    title: "自分で入れたカラーと黒染めが重なった髪でも、明るくできる？",
    answer: "髪の状態に合わせて、明るさとデザインを調整すればできます。自分で入れたカラーと黒染めが重なった髪を、明るく仕上げた事例です。",
    history: "縮毛矯正をしていて、1週間前にブリーチを1回。色が気に入らず、自分でピンクのカラーバター（色付きのトリートメント）を入れていました。黒染めの影響で暗く、毛先はかなり傷んでいる状態でした。",
    treatment: "2回に分けて明るくしました。傷みの強い毛先は無理に明るくせず、根元を明るく・毛先を暗めにするデザインを担当からご提案しています。",
    bleachCount: "2回",
    duration: "約5時間（1日で仕上げ）",
    texture: "もともと傷みのある髪でしたが、それ以上傷みが進まないよう明るくしました。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回、毛先は洗い流さないトリートメントで保湿を。",
    stylistSlug: "kuwamoto-atsushi",
    before: { url: "/hair-cases/case-3-before.jpg", width: 720, height: 1440, alt: "ピンクと暗い色が混ざったロング（施術前・後ろから）" },
    after: { url: "/hair-cases/case-3-after.jpg", width: 720, height: 1440, alt: "根元を明るく、毛先を暗めに仕上げた髪（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 最終の文）",
  },
  {
    id: "uneven-to-brown",
    concern: "ブリーチ履歴のムラ",
    title: "場所ごとに明るさが違う髪を、ブリーチなしでそろえられる？",
    answer: "できます。明るさがばらばらの髪を、ブリーチをせずに均一なブラウンに仕上げた事例です。",
    history: "根元2cmは地毛、真ん中はブリーチなしのカラー、毛先は2回ブリーチと、場所ごとに明るさがばらばらでした。",
    treatment: "ブリーチはせず、根元・真ん中・毛先で色を3つに分けて塗り、ムラのないブラウンにそろえました。",
    bleachCount: "なし",
    duration: "約2時間（1日で仕上げ）",
    texture: "ツヤのある、傷みを感じにくい手触りに。",
    care: "ブリーチなしでも根元の地毛が伸びて目立ってくるので、次の来店は2か月前後が目安です。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-4-before.jpg", width: 720, height: 1440, alt: "根元・中間・毛先で明るさが違うロング（施術前）" },
    after: { url: "/hair-cases/case-4-after.jpg", width: 720, height: 1440, alt: "均一なブラウンにそろえたロング（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 最終の文）",
  },
  {
    id: "perm-cool-beige",
    concern: "縮毛・パーマ",
    title: "パーマをかけた髪でも、寒色系のベージュにできる？",
    answer: "状態によってはできます。パーマをかけた髪を、ブリーチ1回で寒色系のベージュに仕上げた事例です。",
    history: "パーマをかけたブラウンの髪。パーマをかけた髪は色が入りやすく、青みのある色が毛先にだけ濃く入りやすい状態でした。",
    treatment: "傷みの少ない根元から先に明るくし、傷みやすい毛先は後から。色の入り方をそろえて仕上げました。",
    bleachCount: "1回",
    duration: "約4〜5時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄みが出てきたら、紫色のカラーシャンプーを週に1〜2回使うと色が長持ちしやすくなります。",
    stylistSlug: "sakai-motoki",
    before: { url: "/hair-cases/case-5-before.jpg", width: 720, height: 1440, alt: "パーマをかけたブラウンの髪（施術前・横から）" },
    after: { url: "/hair-cases/case-5-after.jpg", width: 720, height: 1440, alt: "寒色系のベージュに仕上げたパーマの髪（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 最終の文）",
  },
  {
    id: "redo-highlight",
    concern: "前の施術の履歴",
    title: "前に入れたハイライトが残っていても、入れ直せる？",
    answer: "入れ直せます。1年半前のハイライトが残る髪に、白っぽいグラデーションのハイライトを入れ直した事例です。",
    history: "1年半前に入れた、根元から毛先へ明るくなるハイライト（エアタッチ）が残っている状態でした。",
    treatment: "前の線に合わせず新しく入れ直し、明るさが足りない所だけもう一度ブリーチしました。",
    bleachCount: "2回",
    duration: "約5時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回、毛先は洗い流さないトリートメントで保湿を。",
    stylistSlug: "kitahara-sho",
    before: { url: "/hair-cases/case-6-before.jpg", width: 720, height: 1279, alt: "前のハイライトが残ったロング（施術前・後ろから）" },
    after: { url: "/hair-cases/case-6-after.jpg", width: 720, height: 1279, alt: "白っぽいグラデーションのハイライトに入れ直したロング（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 最終の文）",
  },
  {
    id: "black-dye-back-to-white",
    concern: "黒染め履歴",
    title: "黒染めしたあとでも、もう一度ホワイトに戻せる？",
    answer: "髪の体力を見ながら進めれば、戻せることがあります。ホワイトを続けていた髪を、黒染めのあとから再びホワイトにブルーを入れたデザインに仕上げた事例です。",
    history: "1年前までホワイトの色を続けていて、半年ほど何もせず置いたあと、茶色と黒で染めていた状態でした。ホワイトにした髪は体力が少ないことが予想されました。",
    treatment: "まず弱めのブリーチで、どこにどんな色が残っているかを確かめ、2回目で赤みを消しながら明るくしました。伸ばしたいご希望に合わせて、明るさは無理に上げきらずに止め、ホワイトにブルーを入れています。",
    bleachCount: "2回",
    duration: "約6時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回。",
    stylistSlug: "kuwamoto-atsushi",
    before: { url: "/hair-cases/case-7-before.jpg", width: 720, height: 960, alt: "黒く染めたショートの髪（施術前）" },
    after: { url: "/hair-cases/case-7-after.jpg", width: 720, height: 1077, alt: "ホワイトにブルーを入れたショート（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 追加5件の最終の文）",
  },
  {
    id: "mens-pale-pink",
    concern: "縮毛・パーマ",
    title: "白髪染め・縮毛矯正・パーマを重ねた髪でも、ピンクにできる？",
    answer: "状態によってはできます。白髪染めや縮毛矯正、パーマの履歴が重なったメンズの髪を、ペールピンクに仕上げた事例です。",
    history: "根元2cmは地毛、その下8cmはブリーチなしの白髪染め、毛先はホワイトの履歴に加えて、ツイストスパイラルパーマと縮毛矯正を2回ずつしていました。",
    treatment: "1回目のブリーチで場所ごとの履歴と傷み具合を確かめ、2回目で明るさをそろえました。パーマや縮毛矯正の履歴がある髪は色が抜けやすいため、少し濃いめにピンクを入れています。",
    bleachCount: "2回",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。ピンクは色が抜けやすいので、色付きのシャンプーやトリートメントで足すと長持ちしやすくなります。",
    stylistSlug: "miho-haruki",
    before: { url: "/hair-cases/case-8-before.jpg", width: 720, height: 1440, alt: "暗い色のメンズショート（施術前）" },
    after: { url: "/hair-cases/case-8-after.jpg", width: 720, height: 1440, alt: "ペールピンクに仕上げたメンズショート（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 追加5件の最終の文）",
  },
  {
    id: "long-retouch-pink",
    concern: "黒染め履歴",
    title: "根元が20cm伸びた黒染めの髪でも、毛先と同じピンクにそろえられる？",
    answer: "状態によってはできます。根元が20cm近く伸び、伸びた部分に黒染めの履歴がある髪を、毛先までピンクにそろえた事例です。",
    history: "根元が20cm近く伸びたロングリタッチ。伸びた部分には黒染めの履歴があり、毛先は明るくブリーチしてある状態でした。",
    treatment: "伸びた部分と明るい毛先では傷み具合が違うので、色の出方に差が出ないよう、場所ごとに明るくする強さを変えました。そのうえで、毛先まで色が流れにくいピンクを重ねています。",
    duration: "約5時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。ピンクは色が抜けやすいので、色付きのシャンプーやトリートメントで足すと長持ちしやすくなります。",
    stylistSlug: "miho-haruki",
    before: { url: "/hair-cases/case-9-before.jpg", width: 720, height: 1280, alt: "根元が暗く伸び、毛先が明るい髪（施術前）" },
    after: { url: "/hair-cases/case-9-after.jpg", width: 720, height: 1280, alt: "毛先までピンクにそろえたボブ（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 追加5件の最終の文）",
  },
  {
    id: "turquoise-balayage",
    concern: "前の施術の履歴",
    title: "暗く染めた髪を、ターコイズのバレイヤージュにできる？",
    answer: "2回の来店に分けて、できます。前のバレイヤージュの上から暗く染めていた髪を、ターコイズのバレイヤージュに仕上げた事例です。",
    history: "1年前に入れたバレイヤージュ（根元から毛先へ明るくなるハイライト）の上から、何度か暗めのカラーを重ねていました。",
    treatment: "1日ですべてやると時間がかかりすぎて髪にも負担がかかるため、2回に分けました。1回目は伸びた根元と残っていた色を整え、いったん暗めに染めて終了。約3か月後の2回目に、グラデーションのハイライトを入れてターコイズにしています。",
    duration: "1回目 約5時間／2回目 約4時間（間は約3か月）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。ターコイズは色が抜けやすいので、色付きのシャンプーやトリートメントで足すと長持ちしやすくなります。",
    stylistSlug: "kitahara-sho",
    before: { url: "/hair-cases/case-10-before.jpg", width: 720, height: 1290, alt: "前のバレイヤージュの上から暗く染めたロング（施術前・後ろから）" },
    after: { url: "/hair-cases/case-10-after.jpg", width: 720, height: 1290, alt: "ターコイズのバレイヤージュに仕上げたロング（仕上がり・後ろから）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 追加5件の最終の文）",
  },
  {
    id: "gray-blend-balayage",
    concern: "白髪",
    title: "白髪を、染めて隠すのではなく目立たなくできる？",
    answer: "できます。ブリーチ履歴のある髪に、白髪をぼかしてなじませるバレイヤージュを入れた事例です。",
    history: "以前にブリーチをしたことがあり、根元の白髪が目立ってきていました。",
    treatment: "全体を明るくしたあと、根元に暗めの色を入れ、その境目をぼかして毛先へ自然につなげました。白髪が伸びてきても目立ちにくいデザインです。",
    bleachCount: "1回",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。白髪をぼかすデザインなので、伸びてきても根元の境目は目立ちにくくなっています。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-11-before.jpg", width: 720, height: 960, alt: "根元の白髪が目立ってきたショート（施術前・後ろから）" },
    after: { url: "/hair-cases/case-11-after.jpg", width: 720, height: 960, alt: "白髪をぼかしてなじませたショート（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 追加5件の最終の文）",
  },
];

/** ページに出してよい事例（同意の日付があるものだけ） */
export const publishableHairCases = (): readonly HairCase[] =>
  hairCases.filter((c) => Boolean(c.consentConfirmedAt));
