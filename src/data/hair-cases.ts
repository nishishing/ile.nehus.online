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

export const hairCases: readonly HairCase[] = [];

/** ページに出してよい事例（同意の日付があるものだけ） */
export const publishableHairCases = (): readonly HairCase[] =>
  hairCases.filter((c) => Boolean(c.consentConfirmedAt));
