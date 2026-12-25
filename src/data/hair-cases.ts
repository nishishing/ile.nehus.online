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
  /** 担当者（src/data/stylists.ts の slug）。分からないときは書かない＝担当の1文を出さない */
  stylistSlug?: string;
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
  {
    id: "thin-hair-blonde-3steps",
    concern: "黒染め履歴",
    title: "黒染めとブリーチを繰り返した細い髪でも、ブロンドにできる？",
    answer: "状態によってはできます。黒染めとブリーチを繰り返した細く傷みやすい髪を、3回に分けて少しずつ明るくし、ブロンドに仕上げた事例です。",
    history: "細くて柔らかい髪質で、もともと傷みが強い状態。2年の間にブリーチと黒染めをそれぞれ2回ずつ繰り返し、赤い髪にしていた時期もありました。",
    treatment: "一度で無理に明るくせず、根元と毛先の明るさの差を見ながら3回に分けて明るくしました。",
    bleachCount: "3回",
    duration: "約5〜6時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回、毛先は洗い流さないトリートメントで保湿を。",
    stylistSlug: "sakai-motoki",
    before: { url: "/hair-cases/case-12-before.jpg", width: 720, height: 1440, alt: "暗い色のロング（施術前）" },
    after: { url: "/hair-cases/case-12-after.jpg", width: 720, height: 1440, alt: "ブロンドに仕上げたロング（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "color-butter-to-white",
    concern: "黒染め履歴",
    title: "黒染めやカラーバターの色が残った髪でも、ホワイトにできる？",
    answer: "状態によってはできます。黒染め・カラーバター・ふつうのカラーの色が重なって残った髪を、ホワイトに仕上げた事例です。",
    history: "黒染め、カラーバター（色付きのトリートメント）、ふつうのカラーの色が残っていて、根元も長く伸びていました。髪の傷みもある状態でした。",
    treatment: "髪が切れないよう、熱を出さないことをいちばんに、薄く塗って少しずつ色を抜きました。残った色が取れたところで、ホワイトに整えています。",
    duration: "約5〜6時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回、毛先は洗い流さないトリートメントで保湿を。",
    // 担当者は不明（オーナー 12/18「担当者不明」）→ 担当の1文は出さない
    before: { url: "/hair-cases/case-13-before.jpg", width: 720, height: 1440, alt: "暗い紫みの色が残ったミディアム（施術前）" },
    after: { url: "/hair-cases/case-13-after.jpg", width: 720, height: 1440, alt: "ホワイトに仕上げたボブ（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "back-to-white-blonde",
    concern: "前の施術の履歴",
    title: "明るい髪を暗めに染めたあとでも、ホワイトブロンドに戻せる？",
    answer: "状態によってはできます。一度かなり明るくした髪に、中くらいの明るさのカラーを何回か重ねた状態から、ホワイトブロンドに戻した事例です。",
    history: "以前はかなり明るい髪でしたが、その上から中くらいの明るさのカラーを何回か重ね、色が残っている状態でした。すでに傷みもありました。",
    treatment: "まず髪の内側を補う前処理をしてから、短い時間で全体に薬を行き渡らせ、残った色を外しました。そのうえでホワイトブロンドに整えています。",
    duration: "約4〜5時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回、毛先は洗い流さないトリートメントで保湿を。",
    stylistSlug: "kuwamoto-atsushi",
    before: { url: "/hair-cases/case-14-before.jpg", width: 720, height: 1440, alt: "根元が暗く、中間から毛先が黄みの残る髪（施術前）" },
    after: { url: "/hair-cases/case-14-after.jpg", width: 720, height: 1440, alt: "ホワイトブロンドに仕上げたロング（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "regrowth-to-red-design",
    concern: "赤・暖色の残留",
    title: "根元が伸びて赤い色も残っていても、赤のデザインカラーにできる？",
    answer: "できます。根元が長く伸び、前の赤い色が残っていた髪を、いったんホワイトにそろえてから赤のデザインカラーに仕上げた事例です。",
    history: "根元が長く伸びていて、前に入れた赤い色も毛先に残っている状態でした。",
    treatment: "伸びた根元と残った赤みを何度かに分けて抜き、全体をホワイトにそろえてから、赤のデザインカラーを入れました。赤がほかの部分に移らないよう、気をつけて仕上げています。",
    duration: "約4〜5時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。赤は色が抜けやすいので、色付きのシャンプーやトリートメントで足すと長持ちしやすくなります。",
    stylistSlug: "sakai-motoki",
    before: { url: "/hair-cases/case-15-before.jpg", width: 720, height: 1440, alt: "根元が長く伸びたロング（施術前）" },
    after: { url: "/hair-cases/case-15-after.jpg", width: 720, height: 1440, alt: "ホワイトに赤を入れたデザインカラー（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "warm-root-milktea",
    concern: "赤・暖色の残留",
    title: "前の赤みが残った髪を、そのままデザインに活かせる？",
    answer: "活かせます。残っていた赤みを根元の暖かい色として使い、ミルクティーベージュと毛先の黒を組み合わせた事例です。",
    history: "前のカラーの赤みが残っている状態でした。",
    treatment: "赤みを消すのではなく、根元の暖かい色としてそのまま使いました。全体はミルクティーベージュにし、毛先3〜5cmは黒にして、全体を引き締めています。",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄みが出てきたら、紫色のカラーシャンプーを週に1〜2回使うと色が長持ちしやすくなります。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-16-before.jpg", width: 600, height: 1200, alt: "赤みが残ったウルフ（施術前・後ろから）" },
    after: { url: "/hair-cases/case-16-after.jpg", width: 600, height: 1200, alt: "ミルクティーベージュのウルフ（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "mixed-history-milktea",
    concern: "ブリーチ履歴のムラ",
    title: "場所ごとにブリーチの回数が違う髪でも、ミルクティー色にそろえられる？",
    answer: "そろえられます。場所ごとに履歴が違う髪を塗り分けて整え、ほんのりピンクを感じるミルクティーに仕上げた事例です。",
    history: "根元は地毛、その下はブリーチ1回のあと暗く染めた部分、毛先はブリーチ2回以上と、場所ごとに履歴が違う状態でした。",
    treatment: "履歴の境目ごとに塗り分け、暗くなっていた中間を先に整えてから、根元を明るくしました。そのうえで、ほんのりピンクを感じるミルクティーに仕上げています。",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄みが出てきたら、紫色のカラーシャンプーを週に1〜2回使うと色が長持ちしやすくなります。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-17-before.jpg", width: 720, height: 1440, alt: "場所ごとに明るさの違うロング（施術前・後ろから）" },
    after: { url: "/hair-cases/case-17-after.jpg", width: 720, height: 1440, alt: "ほんのりピンクのミルクティー（仕上がり・後ろから）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "damaged-coral-pink",
    concern: "ブリーチ履歴のムラ",
    title: "傷みが強い髪でも、ブリーチ感の出ないピンクにできる？",
    answer: "状態によってはできます。毛先の傷みが強い髪を、あえて真っ白まで抜かずに、ツヤのあるコーラルピンクに仕上げた事例です。",
    history: "ブリーチ履歴があり、中間から毛先の傷みが強く、オレンジの色も残っている状態でした。",
    treatment: "根元・中間・毛先で髪の体力が違うため、2段階に分けて進めました。真っ白まで抜かず、暖かい色を少し残すことで、傷みを抑えてツヤを保っています。色が落ちたあとは、肌になじむベージュになるよう設計しました。",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。ピンクは色が抜けやすいので、色付きのシャンプーやトリートメントで足すと長持ちしやすくなります。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-18-before.jpg", width: 600, height: 1200, alt: "根元が伸び、毛先にブリーチ履歴のある髪（施術前）" },
    after: { url: "/hair-cases/case-18-after.jpg", width: 600, height: 1200, alt: "ツヤのあるコーラルピンク（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "gray-hair-greige-balayage",
    concern: "白髪",
    title: "白髪が3〜4割あっても、明るいデザインカラーを楽しめる？",
    answer: "楽しめます。根元の白髪を活かしてぼかしながら、バレイヤージュで柔らかいグレージュに仕上げた事例です。",
    history: "根元の伸びた部分の3〜4割が白髪で、毛先にはブリーチ履歴と黄ばみが残っていました。明るさにもムラがある状態でした。",
    treatment: "根元から毛先へ自然につながるようにぼかしながら、根元から毛先へ明るくなるハイライト（バレイヤージュ）を入れ、毛先の黄ばみを抑えて柔らかいグレージュにしました。",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。白髪をぼかすデザインなので、伸びてきても根元の境目は目立ちにくくなっています。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-19-before.jpg", width: 720, height: 1440, alt: "根元に白髪が伸びた髪（施術前・上から）" },
    after: { url: "/hair-cases/case-19-after.jpg", width: 720, height: 1440, alt: "白髪をぼかしたグレージュ（仕上がり・上から）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "regrowth-seamless-coral-beige",
    concern: "前の施術の履歴",
    title: "根元が伸びた暗い部分を、明るい毛先に境目なくつなげられる？",
    answer: "つなげられます。2〜3cm伸びた根元を、明るい毛先と境目が出ないようにつなげ、柔らかいコーラルベージュに仕上げた事例です。",
    history: "毛先は明るくしてあり、根元が2〜3cm伸びて暗くなっている状態でした。",
    treatment: "根元に熱がこもらないよう、薄く塗ってから重ねて塗り、明るさが均一になるようにしました。毛先との境目が出ないようにつなげています。",
    duration: "約4時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄みが出てきたら、紫色のカラーシャンプーを週に1〜2回使うと色が長持ちしやすくなります。",
    stylistSlug: "takizawa-yoshinori",
    before: { url: "/hair-cases/case-20-before.jpg", width: 720, height: 1440, alt: "根元が伸びて暗くなった髪（施術前）" },
    after: { url: "/hair-cases/case-20-after.jpg", width: 720, height: 1440, alt: "境目なくつないだコーラルベージュ（仕上がり）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  {
    id: "uneven-root-even-tone",
    concern: "ブリーチ履歴のムラ",
    title: "前回の明るさにムラがある傷んだ髪を、きれいにそろえられる？",
    answer: "そろえられます。前回の根元の明るさが場所によって足りずムラになっていた傷んだ髪を、明るさをそろえて仕上げた事例です。",
    history: "前回の根元の明るさが場所によって足りず、ムラが残っていました。髪の傷みもある状態でした。",
    treatment: "場所ごとの明るさに合わせて薬の量と強さを変え、伸びた根元には多めに、中間は薄く塗って、全体の明るさをそろえました。",
    duration: "約5時間（1日で仕上げ）",
    texture: "ツヤが出て、傷みをほとんど感じない手触りに。",
    care: "次の来店は1か月半〜2か月後が目安です。黄ばみが気になったら紫色のカラーシャンプーを週に1〜2回、毛先は洗い流さないトリートメントで保湿を。",
    stylistSlug: "sakai-motoki",
    before: { url: "/hair-cases/case-21-before.jpg", width: 720, height: 1002, alt: "明るさにムラのあるロング（施術前・後ろから）" },
    after: { url: "/hair-cases/case-21-after.jpg", width: 720, height: 932, alt: "明るさをそろえたロング（仕上がり・後ろから）" },
    consentConfirmedAt: "2026-12-18",
    sourceNote: "オンサロ ケースワーク・オンサロ担当が選定（12/18 残り10件の最終の文）",
  },
  // 12/25 オンサロ担当から（12/18 の続く分担）。12/25 オーナー「顔はOK！」＝お顔を含めて掲載可
  {
    id: "dark-dye-3bleach-white-blonde",
    concern: "前の施術の履歴",
    title: "暗く染めた髪でも、ホワイトブロンドにできる？",
    answer: "髪の体力が残っていれば、できます。暗めのカラーを重ねてきた髪を、ブリーチ3回でホワイトブロンドに仕上げた事例です。",
    history: "ワンカラーを何度か重ね、暗くしたり明るくしたりしてきた髪。ブリーチや縮毛矯正はしていませんが、アイロンなどの熱による傷みがある状態でした。",
    treatment: "髪に残った暗い色を、髪の体力を残しながら少しずつ追いかけ、3回に分けて明るくしました。最後に黄みをおさえて白っぽく仕上げています。",
    bleachCount: "3回",
    duration: "5〜6時間（1日で仕上げ）",
    texture: "サラサラで、髪の体力にもまだ余裕が残る状態に仕上げました。",
    care: "黄ばみ対策に紫色のカラーシャンプーを週に1〜2回。毛先は傷みやすいので、洗い流さないトリートメントで保湿を。",
    stylistSlug: "kuwamoto-atsushi",
    before: { url: "/hair-cases/case-22-before.jpg", width: 720, height: 1072, alt: "暗めのカラーを重ねてきたミディアムの髪（施術前・後ろから）" },
    after: { url: "/hair-cases/case-22-after.jpg", width: 720, height: 1075, alt: "ブリーチ3回で仕上げたホワイトブロンドのミディアム（仕上がり）" },
    consentConfirmedAt: "2026-12-25",
    sourceNote: "オンサロ ケースワーク dark-dye-3bleach-white-blonde-kuwamoto・オンサロ担当（12/25）",
  },
];

/** ページに出してよい事例（同意の日付があるものだけ） */
export const publishableHairCases = (): readonly HairCase[] =>
  hairCases.filter((c) => Boolean(c.consentConfirmedAt));
