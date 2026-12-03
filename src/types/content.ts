/**
 * Content type definitions for iLe site.
 * 1:1 with the microCMS schema (see docs/microcms-schema.md).
 * Pages consume these via the loaders in src/lib/content.ts, which
 * fetch from microCMS when configured and fall back to src/data/*.
 */

/** Image field as returned by the microCMS media API. */
export interface MicroCMSImage {
  url: string;
  width?: number;
  height?: number;
}

export type SalonSlug = "harajuku-a" | "harajuku-b" | "nagoya" | "nagaoka";

export interface Salon {
  slug: SalonSlug;
  number: string; // "01", "02", ...
  name: string; // "iLe 原宿"
  nameLatin: string; // "iLe Harajuku A"
  city: string; // "Harajuku / Tokyo"
  cityShort: string; // "HARAJUKU A"
  formerName?: string; // "nehus", "nehus 名古屋", etc.
  address: string;
  access?: string; // nearest stations, e.g. "原宿駅7分 / 明治神宮前駅2分"
  openedAt: string; // "2020.08.01"
  renamedAt?: string;
  hours: string;
  holidays?: string;
  phone?: string;
  hotPepperUrl?: string;
  /** Google マップの店舗ページ（GBP・Google担当2 が API から取得 2026-10-20） */
  googleMapsUrl?: string;
  /** Google の placeId（同上） */
  googlePlaceId?: string;
  mapLat?: number;
  mapLng?: number;
  description: string;
  /** Richer, factual meta description for SEO/LLMO (area, access, services,
   *  hours). Falls back to `description` when absent. The displayed brand
   *  tagline (`description`) stays untouched. */
  seoDescription?: string;
  badge: string; // "— origin", "— formerly nehus"
  stylistCount?: number;
  heroImage?: MicroCMSImage;
  gallery?: MicroCMSImage[];
}

export interface Stylist {
  slug: string;
  name: string;
  nameJa?: string;
  salonSlug: SalonSlug;
  position?: string; // "Founder", "Director"
  profile?: string;
  instagram?: string;
  hotPepperUrl?: string;
  specialties?: string[];
  portrait?: MicroCMSImage;
}

export type JournalCategory = "press" | "story" | "news" | "media" | "column";

export interface JournalPost {
  slug: string;
  category: JournalCategory;
  categoryLabel: string;
  title: string;
  subtitle?: string;
  publishedAt: string; // ISO date
  publishedAtLabel: string; // "August 1, 2026"
  /** 公開後に中身（題名・要約・本文・FAQ）を直した日（YYYY-MM-DD）。構造化データの dateModified とサイトマップの lastmod に使う */
  updatedAt?: string;
  body?: string;
  summary?: string;
  eyecatchAlt?: string;
  eyecatch?: MicroCMSImage;
  ogImage?: MicroCMSImage;
  /** Set on auto-generated "column" posts: the source SEO topic + keywords.
   *  Used to dedupe topics across runs; not rendered. */
  topic?: string;
  keywords?: readonly string[];
  /** 記事の最後の「よくある質問」（2026-10-20〜）。FAQPage の構造化データにもなる */
  faq?: readonly { question: string; answer: string }[];
  /** scripts/enrich-post.mjs で「AI による概要」向けに書き足した日（2026-11-29〜）。済みの記事を飛ばすのに使う */
  enrichedAt?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

/** A verified external link (third-party page about the brand/person). */
export interface ExternalLink {
  label: string; // "リクエストQJ SALON REPORT"
  url: string;
}

export interface Representative {
  name: string; // "酒井 元樹"
  nameLatin: string; // "Motoki Sakai"
  title: string; // "共同代表"
  titleEn: string; // "Co-Representative"
  id: string; // JSON-LD @id fragment, e.g. "#founder"
  /** E-E-A-T: short public bio surfacing expertise. */
  bio?: string;
  /** E-E-A-T: areas of expertise → Person.knowsAbout. */
  knowsAbout?: string[];
  /** E-E-A-T: authored/co-authored work title (→ Person.subjectOf Book). */
  authoredBook?: string;
  /** E-E-A-T: identity profiles (Instagram, Hot Pepper Beauty) → Person.sameAs. */
  sameAs?: string[];
  /** E-E-A-T: third-party interviews / seminar pages → Person.subjectOf. */
  press?: ExternalLink[];
}

/** Co-authored book — an external authority signal (→ Book JSON-LD). */
export interface AuthoredBook {
  title: string; // full title incl. subtitle
  publisher: string;
  publisherUrl?: string;
  datePublished: string; // ISO yyyy-mm-dd
  isbn?: string;
  /** Canonical external page (publisher's book page). */
  url?: string;
  /** Other listings (Amazon etc.). */
  sameAs?: string[];
  /** JSON-LD @id fragments of the representative authors. */
  authorIds: string[];
}

export interface SiteConfig {
  domain: string;
  url: string;
  siteName: string;
  companyName: string;
  companyNameLatin: string;
  /** Public co-representatives of the company. */
  representatives: Representative[];
  /** E-E-A-T: the co-authored book (verified facts only). */
  book?: AuthoredBook;
  /** E-E-A-T: brand-level third-party media coverage. */
  press?: ExternalLink[];
  /**
   * エフェクトブリーチの広がり — 権威性(ambition)向けの確定ファクトのみ
   * (オーナー確認 2026-07-26)。数値の断定を避けるため ambassadors は丸めた文字列。
   */
  effectBleach?: {
    /** 開発・発売年。 */
    developedYear: number;
    /** 導入が広がっている国(確定分)。 */
    countries: string[];
    /** iLe の技術を学ぶアンバサダー数(変動値のため丸めた表現)。 */
    ambassadors: string;
  };
  /**
   * KAMI CHARISMA 受賞歴 — 第三者評価の権威性(E-E-A-T)。確定ファクト集§7準拠。
   * ⚠️ grade はその年の正式呼称そのまま(ヘアカラー部門は 2024アワードから「星」→「色」)。
   * 年をまたいで呼称を統一しない。個人受賞とサロン受賞は別実績。
   */
  kamiCharisma?: {
    organizer: string;
    /** 会長/副会長・運営法人名の扱いなど(「記載なし」も事実として明記)。 */
    organizerNote: string;
    url: string;
    /** 個人受賞(ヘアカラー部門)。 */
    personal: { name: string; awards: { year: string; grade: string }[] }[];
    /** サロン受賞(個人とは別実績)。 */
    salon: { year: string; detail: string }[];
    /** Greaty∞（2027アワードから）。地域・ジャンル別の個人／サロン受賞。 */
    greaty?: { year: string; category: string; who: string }[];
  };
  /** Identity used for author-signed pages (/message, /story). */
  founderName: string;
  founderNameLatin: string;
  foundedAt: string;
  foundedAtLabel: string;
  unifiedAt: string;
  unifiedAtLabel: string;
  /** 表示用の本社住所(全文)。概要表などに出す。 */
  headOffice: string;
  /** JSON-LD PostalAddress 用の構造化住所(検索エンジン/LLM向け)。 */
  headOfficeParts?: {
    postalCode: string;
    addressRegion: string;
    addressLocality: string;
    streetAddress: string;
  };
  /** 代表電話(表示用 03-xxxx形式)。 */
  contactTel?: string;
  contactEmail: string;
  description: string;
  ogImage: string;
  twitterHandle?: string;
  instagramHandle?: string;
  youtubeChannelUrl?: string;
}
