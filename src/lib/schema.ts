/**
 * Schema.org / JSON-LD builders.
 *
 * Critical for LLMO — these JSON-LD blocks are how
 * ChatGPT / Claude / Perplexity / Google AI Overviews
 * understand the iLe brand, salons, founder, etc.
 *
 * Each builder returns a plain object that should be
 * emitted inside <script type="application/ld+json">.
 */
import { showYearEnd, yearEnd } from "~data/year-end";

import { site } from "~data/site";
import { salons } from "~data/salons";
import type { Salon, JournalPost, FaqItem } from "~types/content";

/** Make a `{ url, ... }`-shaped image absolute (local paths get the site
 *  origin; already-absolute CDN URLs — e.g. microCMS — pass through). */
function absUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  return url.startsWith("http") ? url : `${site.url}${url}`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.companyName,
    alternateName: [site.siteName, site.companyNameLatin],
    url: site.url,
    logo: `${site.url}/logo.svg`,
    foundingDate: site.foundedAt,
    // E-E-A-T: 第三者が iLe について書いた記事と、店舗の外部プロフィールを
    // 機械可読で結ぶ。自社の主張ではなく「外から書かれた事実」を辿れる形にする。
    // （2026-09-16 実測: AI は地域の候補を HPB のページから作っていた）
    subjectOf: site.press?.length
      ? site.press.map((p) => ({
          "@type": "WebPage",
          name: p.label,
          url: p.url,
        }))
      : undefined,
    // E-E-A-T: the brand's authority comes from its named experts.
    knowsAbout: [
      "エフェクトブリーチ",
      "ブリーチ",
      "ハイトーンカラー",
      "バレイヤージュ",
      "ハイライト",
      "デザインカラー",
      "ブリーチのダメージコントロール",
      "複雑履歴のブリーチ",
    ],
    founder: site.representatives.map((r) => {
      // E-E-A-T: KAMI CHARISMA awards as a machine-readable authority signal.
      // Grade strings are each year's official name (color/star varies by year).
      const kami = site.kamiCharisma?.personal.find((p) => p.name === r.name);
      return {
        "@type": "Person",
        "@id": `${site.url}/${r.id}`,
        name: r.name,
        alternateName: r.nameLatin,
        jobTitle: `${r.title} / ${r.titleEn}`,
        description: r.bio,
        knowsAbout: r.knowsAbout,
        worksFor: { "@id": `${site.url}/#organization` },
        award: kami?.awards.length
          ? kami.awards.map(
              (a) => `KAMI CHARISMA ${a.year} ${a.grade}（ヘアカラー部門）`,
            )
          : undefined,
        // E-E-A-T: verified identity profiles + third-party coverage.
        sameAs: r.sameAs?.length ? r.sameAs : undefined,
        subjectOf: r.press?.length
          ? r.press.map((p) => ({
              "@type": "WebPage",
              name: p.label,
              url: p.url,
            }))
          : undefined,
      };
    }),
    address: {
      "@type": "PostalAddress",
      addressCountry: "JP",
      addressRegion: site.headOfficeParts?.addressRegion ?? "Tokyo",
      addressLocality: site.headOfficeParts?.addressLocality ?? site.headOffice,
      streetAddress: site.headOfficeParts?.streetAddress,
      postalCode: site.headOfficeParts?.postalCode,
    },
    telephone: site.contactTel ? "+81-" + site.contactTel.replace(/^0/, "").replace(/-/g, "-") : undefined,
    email: site.contactEmail,
    // 店舗の外部プロフィール（HPB）も結ぶ。2026-09-21 実測で、AI は地域の
    // 候補リストを HPB のページから作っていた＝外部プロフィールとの結び付きが効く。
    sameAs: [
      ...(site.instagramHandle
        ? [`https://www.instagram.com/${site.instagramHandle}/`]
        : []),
      // 全店のサロンアカウント（2026-11-23 オーナー決定で全店統合）。予約・スタイル写真はこちら
      "https://www.instagram.com/ile.hairsalon/",
      ...(site.youtubeChannelUrl ? [site.youtubeChannelUrl] : []),
      ...salons.map((s) => s.hotPepperUrl).filter((u): u is string => !!u),
    ],
    description: site.description,
  };
}

/**
 * Book(s) authored/co-authored by the representatives — an external authority
 * signal. `author` references the Person @ids defined by organizationSchema
 * (emitted site-wide), so they resolve on any page that also carries it.
 * Bibliographic facts (publisher, date, ISBN, URLs) live in `site.book`.
 */
export function authoredBooksSchema() {
  const book = site.book;
  if (!book) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: book.title,
      author: book.authorIds.map((id) => ({
        "@id": `${site.url}/${id}`,
        name: site.representatives.find((r) => r.id === id)?.name,
      })),
      publisher: {
        "@type": "Organization",
        name: book.publisher,
        url: book.publisherUrl,
      },
      datePublished: book.datePublished,
      isbn: book.isbn,
      url: book.url,
      sameAs: book.sameAs,
      inLanguage: "ja-JP",
      about: "ブリーチ・ヘアカラー",
    },
  ];
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.siteName,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "ja-JP",
    description: site.description,
  };
}

export function personFounderSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#founder`,
    name: site.founderName,
    alternateName: site.founderNameLatin,
    jobTitle: "共同代表 / Co-Representative",
    worksFor: { "@id": `${site.url}/#organization` },
  };
}

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/**
 * Parse a human hours label ("10:00 — 21:00" / "10:00-21:00") into a
 * schema.org OpeningHoursSpecification. Returns undefined if unparseable
 * so we never emit an invalid `openingHours` string.
 */
/** "9:00" → "09:00"（schema.org の時刻は hh:mm）。 */
const hhmm = (t: string) => t.padStart(5, "0");

function openingHoursSpec(hours: string) {
  const m = hours.match(/(\d{1,2}:\d{2})\s*[—–-]\s*(\d{1,2}:\d{2})/);
  if (!m) return undefined;
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ALL_DAYS,
    opens: hhmm(m[1]),
    closes: hhmm(m[2]),
  };
}

function yearEndSpecialHours(salon: Salon) {
  const m = salon.hours.match(/(\d{1,2}:\d{2})\s*[—–-]\s*(\d{1,2}:\d{2})/);
  const out: Record<string, string>[] = [];
  if (m) {
    out.push({
      "@type": "OpeningHoursSpecification",
      validFrom: yearEnd.shortDay,
      validThrough: yearEnd.shortDay,
      opens: hhmm(m[1]),
      closes: yearEnd.shortCloses[salon.slug] ?? "16:00",
    });
  }
  out.push({
    "@type": "OpeningHoursSpecification",
    validFrom: yearEnd.closedFrom,
    validThrough: yearEnd.closedThrough,
    opens: "00:00",
    closes: "00:00",
  });
  return out;
}

export function localBusinessSchema(salon: Salon) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${site.url}/salons/${salon.slug}/#salon`,
    name: salon.name,
    alternateName: salon.nameLatin,
    url: `${site.url}/salons/${salon.slug}`,
    image: absUrl(salon.heroImage?.url),
    telephone: salon.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: salon.address,
      addressCountry: "JP",
    },
    geo:
      salon.mapLat != null && salon.mapLng != null
        ? {
            "@type": "GeoCoordinates",
            latitude: salon.mapLat,
            longitude: salon.mapLng,
          }
        : undefined,
    openingHoursSpecification: openingHoursSpec(salon.hours),
    // 年末年始（~data/year-end・1/5 の終わりまで）。12/30 は短縮、12/31〜1/5 は休み（opens=closes=00:00）
    specialOpeningHoursSpecification: showYearEnd ? yearEndSpecialHours(salon) : undefined,
    parentOrganization: { "@id": `${site.url}/#organization` },
    foundingDate: salon.openedAt,
    description: salon.description,
    // 同じお店の Google マップ・HOT PEPPER Beauty を「同一の店舗」として示す（2026-10-20）。
    // ChatGPT・Gemini が公式サイト・地図・予約サイトの情報を1つの店につなげやすくするため。
    hasMap: salon.googleMapsUrl,
    sameAs: [salon.googleMapsUrl, salon.hotPepperUrl].filter(Boolean),
    identifier: salon.googlePlaceId
      ? { "@type": "PropertyValue", propertyID: "GooglePlaceID", value: salon.googlePlaceId }
      : undefined,
  };
}

export function articleSchema(post: JournalPost) {
  const image = absUrl(post.ogImage?.url ?? post.eyecatch?.url);
  return {
    "@context": "https://schema.org",
    // Auto-generated SEO columns are blog posts; everything else is an Article.
    "@type": post.category === "column" ? "BlogPosting" : "Article",
    headline: post.title,
    description: post.summary,
    image,
    datePublished: post.publishedAt,
    // 中身（本文・FAQ など）を直した日。無ければ公開日（2026-10-21）
    dateModified: post.updatedAt ?? post.publishedAt,
    // コラムは全記事「監修 酒井 元樹＋西村 涼」の連名（オーナー決定 2026-11-29）。
    // Instagram 等の sameAs を持つ Person と記事を結ぶ。お知らせ・ストーリーは会社のまま
    author:
      post.category === "column"
        ? [{ "@id": `${site.url}/#rep-sakai` }, { "@id": `${site.url}/#founder` }]
        : { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "ja-JP",
    articleSection: post.categoryLabel,
    keywords: post.keywords?.length ? post.keywords.join(", ") : undefined,
    mainEntityOfPage: `${site.url}/journal/${post.slug}`,
    url: `${site.url}/journal/${post.slug}`,
  };
}

/**
 * Standalone Article schema for pages like /story, /message
 * where the page itself is the article (not a journal post).
 */
export interface StandaloneArticle {
  url: string;        // absolute or relative path
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorAsFounder?: boolean;
}
export function standaloneArticleSchema(article: StandaloneArticle) {
  const url = article.url.startsWith("http")
    ? article.url
    : `${site.url}${article.url}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: {
      "@id": article.authorAsFounder
        ? `${site.url}/#founder`
        : `${site.url}/#organization`,
    },
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "ja-JP",
    mainEntityOfPage: url,
    url,
  };
}

/**
 * DefinedTerm — used by /glossary entries.
 * Helps LLMs cite the canonical definition of "iLe", "nehus", "船から島へ".
 */
export interface GlossaryTerm {
  term: string;
  pronunciation?: string;
  definition: string;
  etymology?: string;
  /** ページ内の目印（/glossary#id）。DefinedTerm の url にもなる（2026-10-21〜） */
  id?: string;
  /** 詳しく書いた記事・ページ。定義の下に「詳しく」として出す */
  related?: readonly { href: string; label: string }[];
}
export function definedTermSchema(t: GlossaryTerm) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: t.term,
    alternateName: t.pronunciation,
    description: t.definition,
    url: t.id ? `${site.url}/glossary#${t.id}` : undefined,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "iLe 用語集",
      url: `${site.url}/glossary`,
    },
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${site.url}${item.url}`,
    })),
  };
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Serialize for embedding inside a <script> tag. */
export function jsonLd(schema: unknown): string {
  return JSON.stringify(schema);
}
