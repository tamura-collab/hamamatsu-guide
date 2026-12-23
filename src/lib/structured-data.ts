import { siteConfig } from '@/config/site.config';

/**
 * 構造化データ（JSON-LD）の共通部品。
 * 対象地域（静岡県浜松市）を明示し、検索エンジンや AI 検索に「浜松の地域メディア」であることを伝える。
 */
export function areaPlace() {
  const { city } = siteConfig;
  return {
    '@type': 'City',
    name: city.name,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city.name,
      addressRegion: city.prefecture,
      addressCountry: 'JP',
    },
    containedInPlace: { '@type': 'AdministrativeArea', name: city.prefecture },
  };
}

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

/**
 * 記事本文の「よくある質問」を FAQPage 用に取り出す。
 * Markdown で `**Q. 質問**` の行のすぐ下に回答を書いた段落（<p><strong>Q. …</strong> 回答</p>）だけを対象にする。
 * 該当がなければ空配列（FAQPage は出力しない）。
 */
export function extractFaq(html: string): { question: string; answer: string }[] {
  return [...html.matchAll(/<p><strong>Q[.．]\s*([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/g)]
    .map((m) => ({ question: stripTags(m[1] ?? ''), answer: stripTags(m[2] ?? '') }))
    .filter((f) => f.question && f.answer);
}

/** 一覧ページ用の CollectionPage + ItemList（並び順は画面の表示順と同じにする） */
export function collectionPage(opts: { url: string; name: string; description: string; items: { url: string; name: string }[]; websiteId: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${opts.url}#collection`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: 'ja',
    isPartOf: { '@id': opts.websiteId },
    about: areaPlace(),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, url: item.url, name: item.name })),
    },
  };
}

/** 施設の住所（「静岡県浜松市…」の表記）を PostalAddress にする */
export function postalAddress(address: string) {
  return {
    '@type': 'PostalAddress',
    streetAddress: address,
    addressLocality: siteConfig.city.name,
    addressRegion: siteConfig.city.prefecture,
    addressCountry: 'JP',
  };
}
